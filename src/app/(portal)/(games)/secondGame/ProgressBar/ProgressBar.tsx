import './ProgressBar.css';

export default function ProgressBar({ progressProp }) {
  return (
    <div className="progress-bar">
      <h1 className="progress-bar-text">TECHOMETER</h1>
      <div
        className="progress-bar-fill"
        style={{ width: `${progressProp}%` }}
      ></div>
    </div>
  );
}
