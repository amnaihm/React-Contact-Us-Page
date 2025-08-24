
import styles from './Button.module.css'
const Button = (props) => {
    return (<div>
        <button className={props.outline ? styles.outline : styles.primary}>
            {props.icon}
            {props.text}
        </button>

    </div>
    )
}

export default Button