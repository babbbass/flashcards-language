/** A save whose outcome the test decides, to control the order things happen in. */
export const deferredSave = () => {
  let resolve: (result: { ok: boolean }) => void = () => {};
  const promise = new Promise<{ ok: boolean }>((resolvePromise) => {
    resolve = resolvePromise;
  });
  return { send: jest.fn(() => promise), resolve };
};
