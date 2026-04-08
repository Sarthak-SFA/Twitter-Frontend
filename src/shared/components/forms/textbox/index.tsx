import { forwardRef, type InputHTMLAttributes } from "react";

interface TextBoxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const TextBox = forwardRef<HTMLInputElement, TextBoxProps>(function TextBox(props, ref) {
  const { label, error, className = "", ...restProps } = props;

  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <input ref={ref} className={`form-control ${className}`} {...restProps} />
      {error && <small className="form-error">{error}</small>}
    </div>
  );
});

export default TextBox;