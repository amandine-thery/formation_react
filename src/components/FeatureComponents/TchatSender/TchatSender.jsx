import React, {useState} from 'react';
import PropTypes from 'prop-types';
import Button from '../../UIComponents/Button/Button';
import styles from './TchatSender.module.scss';
import moment from 'moment';

const TchatSender = props => {

  let [messageOutbox, setMessage] = useState('');// hook d'état
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  const submitMessage = async (event) => {
    event.preventDefault();
    const text = messageOutbox.trim();
    if (!text || isSending) return;

    setError('');
    setIsSending(true);
    try {
      const response = await fetch('http://localhost:4456/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: props.nickname,
          message: text,
          heure: moment().format('YYYYMMDDHHmmss'),
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setMessage('');
    } catch (sendError) {
      setError('Envoi impossible. Vérifiez que le serveur de chat est démarré.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className={styles.TchatSender}>
      <form onSubmit={submitMessage}>
        <input type="text" name="messageOutbox" value={messageOutbox} onChange={e => {setMessage(e.currentTarget.value)}} placeholder="Saisissez votre message" />
        <Button type="submit" disabled={isSending || !messageOutbox.trim()} bgColor="tomato">Env<img src="/img/logo.svg" alt=""/>yer</Button>
      </form>
      {error && <p className={styles.error} role="alert">{error}</p>}
    </div>
  );
}

TchatSender.propTypes = {
  nickname: PropTypes.string,
};

export default TchatSender;
