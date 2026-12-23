import React from 'react'; //ReactNode n'est pas importer par défaut
import styles from './Button.module.scss';
import PropTypes from 'prop-types';

/**
 * Commentaire du Button
 * 
 * @param {*} props 
 */
const Button = (props) => {
  console.log(props);

  /**
   * 
   * @param {*} event 
   */
  const onclick=(event)=>{
    const target = event.currentTarget;
    target.classList.add(styles.onclick);
    setTimeout(()=> {
      target.classList.remove(styles.onclick);
    }, 500);

    props.onClick?.(event);
  }
  return (
  <button className={styles.Button} data-testid="Button" type={props.type} disabled={props.disabled} onClick={onclick} style={{border:`1px solid ${props.bgColor}`}}>
    <span className={styles.container} style={{backgroundColor:props.bgColor}}>
      {props.children}
    </span>
  </button>
)};

Button.propTypes={

  onClick: PropTypes.func, //facultative
  bgColor: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  disabled: PropTypes.bool,
}

Button.defaultProps={
  bgColor:'tomato',
  type:'button',
  disabled:false,
  onClick:(evt)=>{},
}

export default Button;
