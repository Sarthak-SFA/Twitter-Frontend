import { forwardRef, type TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(props, ref) {
  const { label, error, className = "", ...restProps } = props;

  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <textarea ref={ref} className={`form-control ${className}`} {...restProps} />
      {error && <small className="form-error">{error}</small>}
    </div>
  );
});

export default TextArea;