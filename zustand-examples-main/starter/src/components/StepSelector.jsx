import { useAppStore } from '../store';

const StepSelector = () => {
  const step = useAppStore((state) => state.step);
  const setStep = useAppStore((state) => state.setStep);

  return (
    <select value={step} onChange={(e) => setStep(Number(e.target.value))}>
      <option value={1}>1</option>
      <option value={5}>5</option>
      <option value={10}>10</option>
    </select>
  );
};

export default StepSelector;