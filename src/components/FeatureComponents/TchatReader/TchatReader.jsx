import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './TchatReader.module.scss';
import moment from 'moment';

const INITIAL_LAST_RELOAD = '20200707000000';

const TchatReader = ({ nickname }) => {
  const [messages, setMessages] = useState([]);
  const [lastReload, setLastReload] = useState(INITIAL_LAST_RELOAD);
  const lastReloadRef = useRef(INITIAL_LAST_RELOAD);
  const latestMessageRef = useRef(null);

  const getRestMessages = async () => {
    const query = new URLSearchParams({
      'heure:gte': lastReloadRef.current,
      _sort: '-heure',
    });

    try {
      const response = await fetch(`http://localhost:4456/messages?${query}`);
      if (!response.ok) return;

      const receivedMessages = await response.json();
      if (!Array.isArray(receivedMessages)) return;

      setMessages((currentMessages) => {
        const knownIds = new Set(currentMessages.map((message) => String(message.id)));
        const newMessages = receivedMessages.filter(
          (message) => !knownIds.has(String(message.id))
        );
        return [...currentMessages, ...newMessages].sort((a, b) =>
          (a.heure || '').localeCompare(b.heure || '')
        );
      });

      const newestHeure = receivedMessages.reduce(
        (newest, message) => (message.heure > newest ? message.heure : newest),
        lastReloadRef.current
      );
      if (newestHeure > lastReloadRef.current) {
        lastReloadRef.current = newestHeure;
        setLastReload(newestHeure);
      }
    } catch {
      // Le lecteur conserve les messages déjà chargés tant que l’API est indisponible.
    }
  };

  useEffect(() => {
    getRestMessages();
    const intervalId = setInterval(getRestMessages, 2000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    latestMessageRef.current?.scrollIntoView?.({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      <br />
      last reload : {moment(lastReload, 'YYYYMMDDHHmmss').format('DD-MM-YYYY HH:mm:ss')}
      <div className={styles.TchatReader}>
        {messages.map((message, index) => (
          <TchatMessage
            message={message}
            nickname={nickname}
            key={message.id ?? `${message.userId}-${message.heure}-${index}`}
          />
        ))}
        <div ref={latestMessageRef} />
      </div>
    </>
  );
};

TchatReader.propTypes = {
  nickname: PropTypes.string,
};

export const TchatMessage = ({ message, nickname }) => {
  const isMine = nickname === message.userId;
  return (
    <div style={{ textAlign: isMine ? 'right' : 'left' }}>
      <div className={`${styles.TchatMessage}${isMine ? ` ${styles.mine}` : ''}`}>
        {message.message}
        <div style={{ color: 'black', fontSize: '12pt', textAlign: 'right', fontStyle: 'italic' }}>
          Emis par : {message.userId}
        </div>
      </div>
    </div>
  );
};

TchatMessage.propTypes = {
  message: PropTypes.object,
  nickname: PropTypes.string,
};

export default TchatReader;
