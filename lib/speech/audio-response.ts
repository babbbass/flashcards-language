/**
 * An MP3 response that honours `Range`: Safari asks for a slice first and refuses to play
 * a file from a server that sends the whole of it back.
 */
export const audioResponse = (audio: Uint8Array<ArrayBuffer>, range: string | null) => {
  const headers = {
    "Content-Type": "audio/mpeg",
    "Cache-Control": "private, max-age=86400",
    "Accept-Ranges": "bytes",
  };
  const [, first, last] = range?.match(/^bytes=(\d+)-(\d*)$/) ?? [];
  const start = Number(first);
  const end = Math.min(last ? Number(last) : audio.length - 1, audio.length - 1);

  if (first === undefined || start > end) {
    return new Response(audio, { headers });
  }
  return new Response(audio.slice(start, end + 1), {
    status: 206,
    headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${audio.length}` },
  });
};
