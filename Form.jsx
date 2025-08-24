import styles from './Form.module.css'
import Button from '../Button-Component/Button'
import { MdMessage } from 'react-icons/md'
import { FaPhoneAlt } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { useState } from 'react'

const Form = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [text, setText] = useState("");

    const OnSubmit = (event) => {
        event.preventDefault();

        setName(event.target[0].value)
        setEmail(event.target[1].value)
        setText(event.target[2].value)
    }
    return (
        <section className={styles.container}>
            <div className={styles.contactform}>
                <div className={styles.top}>
                    <Button
                        text="VIA SUPPORT CHAT"
                        icon={<MdMessage />} />
                    <Button
                        text="VIA CALL"
                        icon={<FaPhoneAlt />} />
                </div>
                <Button
                    outline={true}
                    text="VIA EMAIL"
                    icon={<HiMail />} />

                <form
                    onSubmit={OnSubmit} >
                    <div className={styles.formcontainer}>
                        <label htmlFor='name'>Name</label>
                        <input type='text' name='name' />
                    </div>
                    <div className={styles.formcontainer}>
                        <label htmlFor='email'>Email</label>
                        <input type='text' name='email' />
                    </div>
                    <div className={styles.formcontainer}>
                        <label htmlFor='text'>Text</label>
                        <textarea rows={6} name='text' />
                    </div>
                    <Button text="SUBMIT" />

                    <div>
                        {name} <br />
                        {email} <br />
                        {text}
                    </div>

                </form>
            </div>
            <div className={styles.contactimage}>
                <img src='/contactus3.avif' alt='contact-img' width="100%" />
            </div>
        </section>
    )
}

export default Form