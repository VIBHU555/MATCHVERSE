import { ALL_INTERESTS } from '../utils/matching';

function InterestPicker({ selected, onChange, error }) {
  function toggle(interest) {
    onChange(selected.includes(interest) ? selected.filter((i) => i !== interest) : [...selected, interest]);
  }

  return (
    <fieldset className="field interests-field">
      <legend>Your interests</legend>
      <div className="chip-list">
        {ALL_INTERESTS.map((interest) => (
          <button key={interest} type="button" className={selected.includes(interest) ? 'chip chip-selected' : 'chip'}
            aria-pressed={selected.includes(interest)} onClick={() => toggle(interest)}>
            {interest}
          </button>
        ))}
      </div>
      {error && <p className="field-error" role="alert">{error}</p>}
    </fieldset>
  );
}

export default InterestPicker;
