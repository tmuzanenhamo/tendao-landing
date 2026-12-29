import { after } from '@/components/motion/timing';

const WORD_MS = 45;

// One turn of a conversation. Who is speaking is said in words as well as by
// colour and side, so a screen reader can tell the question from the answer.
// In a scene, a question appears word by word and an answer arrives whole.
export default function Bubble({
  who,
  asking,
  delay = 0,
  children,
}: {
  who: string;
  asking: boolean;
  delay?: number;
  children: string;
}) {
  return (
    <p
      style={after(delay)}
      className={
        asking
          ? 'm-pop ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-sky-700 px-3 py-2 text-white'
          : 'm-pop w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-gray-100 px-3 py-2'
      }
    >
      <span className="sr-only">{who}: </span>
      {asking
        ? children.split(' ').map((word, index) => (
            <span
              key={index}
              className="m-word"
              style={after(delay + 150 + index * WORD_MS)}
            >
              {index > 0 && ' '}
              {word}
            </span>
          ))
        : children}
    </p>
  );
}
