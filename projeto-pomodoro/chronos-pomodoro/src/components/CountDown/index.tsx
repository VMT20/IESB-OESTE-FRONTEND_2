type CountDownProps = {
  minutes: string;
  seconds: string;
};

export function CountDown({ minutes, seconds }: CountDownProps) {
  return (
    <div>
      <span>{minutes[0]}</span>
      <span>{minutes[1]}</span>
      <span>:</span>
      <span>{seconds[0]}</span>
      <span>{seconds[1]}</span>
    </div>
  );
}