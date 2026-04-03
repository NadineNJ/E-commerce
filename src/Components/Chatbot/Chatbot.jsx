import React, { useState, useRef, useEffect, useContext, useCallback } from 'react';
import './Chatbot.css';
import { ShopContext } from '../../Context/ShopContext';
import { Link } from 'react-router-dom';
import api from '../../api/api';

const BOT_NAME = 'Shopper IA';

const WELCOME = {
  from: 'bot',
  text: "Bonjour ! 👋 Je suis votre assistant mode Shopper. Comment puis-je vous aider aujourd'hui ?",
  products: [],
};

const detect = (text) => {
  const t = text.toLowerCase();
  if (/femme|femmes|fille|blouse|tunique|robe|top/.test(t))        return 'women';
  if (/homme|hommes|veste|blouson|bomber|jacket/.test(t))           return 'men';
  if (/enfant|enfants|kid|kids|garçon|sweat|pull/.test(t))          return 'kid';
  if (/nouveau|nouvelle|nouveauté|dernier|récent|new/.test(t))      return 'new';
  if (/populaire|meilleur|best|top|tendance/.test(t))               return 'popular';
  if (/prix|pas cher|moins cher|promo|solde|réduction/.test(t))     return 'cheap';
  if (/cher|luxe|premium|haut de gamme/.test(t))                    return 'expensive';
  if (/bonjour|salut|hello|salam|hi/.test(t))                       return 'greet';
  if (/merci|thank/.test(t))                                        return 'thanks';
  if (/aide|help|comment|quoi/.test(t))                             return 'help';
  return 'unknown';
};

const useBot = (all_product) => {
  const pick = (list, n = 3) =>
    list.slice(0, n).map(p => ({ id: p.id, name: p.name, image: p.image, price: p.new_price }));

  const reply = (input) => {
    const intent = detect(input);
    switch (intent) {
      case 'greet':     return { text: "Bonjour ! 👋 Demandez-moi les nouveautés, les tendances, ou filtrez par femme, homme ou enfant !", products: [] };
      case 'thanks':    return { text: "Avec plaisir ! N'hésitez pas si vous avez d'autres questions. 😊", products: [] };
      case 'help':      return { text: "Je peux vous aider à trouver :\n• Nouvelles collections\n• Articles populaires\n• Vêtements femme, homme ou enfant\n• Meilleurs prix", products: [] };
      case 'new':       return { text: '✨ Voici nos dernières nouveautés :', products: pick([...all_product].sort((a,b) => b.id - a.id)) };
      case 'popular':   return { text: '🔥 Nos articles les plus populaires :', products: pick(all_product.slice(0, 4)) };
      case 'women':     return { text: '👗 Sélection femme du moment :', products: pick(all_product.filter(p => p.category === 'women')) };
      case 'men':       return { text: '🧥 Sélection homme du moment :', products: pick(all_product.filter(p => p.category === 'men')) };
      case 'kid':       return { text: '🧒 Sélection enfant du moment :', products: pick(all_product.filter(p => p.category === 'kid')) };
      case 'cheap':     return { text: '💰 Les meilleurs prix du moment :', products: pick([...all_product].sort((a,b) => a.new_price - b.new_price)) };
      case 'expensive': return { text: '💎 Nos pièces premium :', products: pick([...all_product].sort((a,b) => b.new_price - a.new_price)) };
      default:          return { text: "Je n'ai pas bien compris 😅 Essayez : \"nouveautés\", \"femme\", \"homme\", \"enfant\", \"moins cher\", ou \"tendance\".", products: [] };
    }
  };
  return { reply };
};

const SUGGESTIONS = ['Nouveautés', 'Tendances femme', 'Vestes homme', 'Enfants', 'Moins cher'];

const Chatbot = () => {
  const { all_product, user, token } = useContext(ShopContext);
  const { reply } = useBot(all_product);

  const [open, setOpen]       = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput]     = useState('');
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const bottomRef = useRef(null);

  // Load history from DB when user logs in
  useEffect(() => {
    if (!token || historyLoaded) return;
    api.getChatHistory()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setMessages(data);
        }
        setHistoryLoaded(true);
      })
      .catch(() => setHistoryLoaded(true));
  }, [token, historyLoaded]);

  // Reset loaded flag when user logs out
  useEffect(() => {
    if (!token) {
      setHistoryLoaded(false);
      setMessages([WELCOME]);
    }
  }, [token]);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const saveToDb = useCallback((newMsgs) => {
    if (!token) return;
    api.saveChatMessages(newMsgs).catch(() => {});
  }, [token]);

  const send = (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;
    setInput('');

    const userEntry = { from: 'user', text: userMsg, products: [] };
    setMessages(prev => [...prev, userEntry]);

    setTimeout(() => {
      const botReply = { from: 'bot', ...reply(userMsg) };
      setMessages(prev => {
        const updated = [...prev, botReply];
        saveToDb([userEntry, botReply]);
        return updated;
      });
    }, 500);
  };

  const resetConversation = async () => {
    if (token) {
      await api.clearChatHistory().catch(() => {});
    }
    setMessages([WELCOME]);
  };

  return (
    <>
      <button
        className={`chatbot-fab ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Chatbot"
      >
        {open ? '✕' : '💬'}
      </button>

      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">🛍️</div>
              <div>
                <p className="chatbot-name">{BOT_NAME}</p>
                <p className="chatbot-status">
                  {user ? `Connecté · ${user.name?.split(' ')[0]}` : 'En ligne'}
                </p>
              </div>
            </div>
            <div className="chatbot-header-actions">
              <button
                className="chatbot-reset-btn"
                onClick={resetConversation}
                title="Nouvelle conversation"
              >
                🔄
              </button>
              <button onClick={() => setOpen(false)} title="Fermer">✕</button>
            </div>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chatbot-msg ${msg.from}`}>
                {msg.from === 'bot' && <div className="chatbot-bubble-avatar">🛍️</div>}
                <div className="chatbot-bubble">
                  <p>{msg.text}</p>
                  {msg.products?.length > 0 && (
                    <div className="chatbot-products">
                      {msg.products.map((p) => (
                        <Link
                          key={p.id}
                          to={`/product/${p.id}`}
                          className="chatbot-product-card"
                          onClick={() => setOpen(false)}
                        >
                          <img src={p.image} alt={p.name} />
                          <div className="chatbot-product-info">
                            <p>{p.name}</p>
                            <span>{Number(p.price).toFixed(3)} DT</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="chatbot-suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => send(s)}>{s}</button>
            ))}
          </div>

          <div className="chatbot-input-row">
            <input
              type="text"
              placeholder="Posez votre question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
            />
            <button onClick={() => send()}>➤</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
