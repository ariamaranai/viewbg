(d => {
  let activeElement = d.activeElement;
  let walker = d.createTreeWalker(activeElement, 1);
  let urls = [];
  let e = walker.currentNode;
  let reg = /([^,\s]+) (\d+)/g;
  while (e) {
    if (e.checkVisibility()) {
      let $0 = e.getBoundingClientRect();
      let $1 = $0.y;
      if ($1 >= 0 && $1 < innerHeight && $0.bottom > 0 && ((($1 = $0.x) >= 0 && $1 < innerWidth) || $0.right > 0)) {
        p = 0;
        ($0 = 
          (
            e.localName === "img" &&
            e.naturalWidth > 1 && e.naturalHeight > 1 &&
            (($1 = getComputedStyle(e)).position !== "static" || $1.pointerEvents === "none") &&
            ($1 = e.srcset) && e.naturalWidth < ($1 = $1.match(reg)).sort((a, b) => b[2] - a[2])[0]
              ? $1[0][1]
              : e.src
          ) ||
          (
            $1 = (($1 || getComputedStyle(e)).backgroundImage)) && $1.startsWith("url(") && (
            ($0 = d.createElement("img")).src = $1.slice(5, -2),
            $0.src
          )
        ) && urls.push($0);
      }
    }
    e = walker.nextNode();
  }
  if (!urls.length) {
    let rect = activeElement.getBoundingClientRect();
    let _x = rect.x ^ 0;
    let _y = rect.y ^ 0;
    let minOffset = 65535;
    let images = d.images;
    let i = images.length;
    while (i) {
      let e = images[--i];
      if (e.naturalWidth > 1 && e.naturalHeight > 1) {
        let $0 = e.getBoundingClientRect();
        let offsetX = $0.x - _x;
        offsetX >= 0 && (
          ($0 = $0.y - _y) >= 0 && minOffset >= ($0 += offsetX) && (
            minOffset = $0,
            urls[0] =
              ($0 = e.srcset) && e.naturalWidth < ($0 = $0.match(reg)).sort((a, b) => b[2] - a[2])[0]
                ? $0[0][1]
                : e.src
          )
        );
      }
    }
  }
  return urls;
})(document)
