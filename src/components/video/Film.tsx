import PlayOnPress from '@/components/video/PlayOnPress';
import { VIDEOS_ADDED, type Video } from '@/content/videos';
import { site } from '@/site.config';

/** A film of the app, its caption, and what search engines read about it. */
export default function Film({ video }: { video: Video }) {
  const file = `${site.url}/videos/${video.file}`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: `${file}.jpg`,
    contentUrl: `${file}.mp4`,
    uploadDate: VIDEOS_ADDED,
    duration: `PT${video.seconds}S`,
  };
  return (
    <figure className={video.wide ? 'w-full' : 'w-full max-w-[18rem]'}>
      <script
        type="application/ld+json"
        // Escaped so that nothing in the data can close this script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, '\\u003c'),
        }}
      />
      <PlayOnPress video={video} />
      <figcaption className="mt-2 text-xs text-ink-muted">
        No sound. The school and its people are made up.
      </figcaption>
    </figure>
  );
}
