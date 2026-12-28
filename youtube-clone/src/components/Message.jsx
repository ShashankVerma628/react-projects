const Message = ({ title, children, action, ...rest }) => (
  <div className="message" {...rest}>
    <h2>{title}</h2>
    <p>{children}</p>
    {action}
  </div>
);

export default Message;
