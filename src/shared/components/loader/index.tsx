import { ProgressSpinner } from "primereact/progressspinner";

export default function Loader() {
  return (
    <div className="loader-wrapper">
      <ProgressSpinner style={{ width: "40px", height: "40px" }} strokeWidth="4" />
    </div>
  );
}