'use strict';

// Kareyi sayfanın iş parçacığı dışında çözer; bitmap kopyalanmadan aktarılır.
self.onmessage = async ({ data: { no, blob } }) => {
  try {
    const kare = await createImageBitmap(blob);
    self.postMessage({ no, kare }, [kare]);
  } catch {
    self.postMessage({ no, kare: null });
  }
};
