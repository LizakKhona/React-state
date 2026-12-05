import s from "./Notification.module.css"

export const Notification = ({ message }) => <p className={s.notif}>{message}</p>;