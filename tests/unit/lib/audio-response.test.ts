/** @jest-environment node */
import { audioResponse } from "@/lib/speech/audio-response";

const audio = new Uint8Array([1, 2, 3, 4]);

const bytesOf = async (response: Response) => [...new Uint8Array(await response.arrayBuffer())];

describe("audioResponse", () => {
  it("sends the whole file by default", async () => {
    const response = audioResponse(audio, null);

    expect(response.status).toBe(200);
    expect(await bytesOf(response)).toEqual([1, 2, 3, 4]);
  });

  it("sends the slice Safari asks for", async () => {
    const response = audioResponse(audio, "bytes=0-1");

    expect(response.status).toBe(206);
    expect(response.headers.get("Content-Range")).toBe("bytes 0-1/4");
    expect(await bytesOf(response)).toEqual([1, 2]);
  });
});
