import { Row } from "../api";

export type Part = (
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  c: string,
  lit?: boolean,
  round?: boolean,
  yaw?: number,
  roll?: number,
) => void;
const tau = 2 * Math.PI;
const gold = "#ffd78b",
  cream = "#d4e6ed",
  ice = "#83ecfc";
function tree(p: Part, x: number, z: number, h: number) {
  p(x, 0.75, z, 0.17, 1, 0.17, "#5d5141");
  p(
    x,
    h * 0.48 + 0.65,
    z,
    h * 0.74,
    h * 0.93,
    h * 0.74,
    h > 1.7 ? "#227665" : "#255b52",
    false,
    true,
  );
}
function homes(p: Part, x: number, z: number, seed: number) {
  const roof = ["#965843", "#567396", "#947061", "#806694"][seed % 4];
  for (const a of [-1.8, 1.8])
    for (const b of [-1.9, 1.9]) {
      const h = 1.15 + (seed + a * b > 32 ? 0.62 : 0);
      const cx = x + a,
        cz = z + b;
      p(cx, 0.21 + h / 2, cz, 2.5, h, 2.27, "#8ca1a7");
      for (const sign of [-1, 1]) {
        p(
          cx + sign * 0.67,
          h + 0.43,
          cz,
          1.56,
          0.2,
          2.6,
          roof,
          false,
          false,
          0,
          -sign * 0.42,
        );
        p(cx + sign * 0.7, 0.88, cz + 1.15, 0.55, 0.43, 0.05, gold, true);
      }
      p(cx, 0.7, cz + 1.15, 0.55, 0.93, 0.09, "#284259");
      p(cx, 0.245, cz + 1.52, 0.61, 0.05, 0.8, "#64757a");
    }
  tree(p, x + 0.1, z, 1.62);
}
function tower(p: Part, x: number, z: number, h: number, w: number, k: number) {
  const glass = ["#274765", "#27506a", "#334867", "#264056"][k % 4];
  const trim = [ice, "#96b2fa", gold, "#d6aeff"][k % 4];
  p(x, h / 2 + 0.23, z, w, h, w * 0.85, glass);
  for (let j = 1; j < h; j += 1.45) {
    p(x, j, z, w + 0.14, 0.17, w * 0.85 + 0.14, "#658292");
    for (let m = -1; m < 2; m++)
      if ((Math.floor(j) + m + k) % 4 !== 0) {
        p(
          x + m * w * 0.31,
          j + 0.32,
          z + w * 0.43,
          w * 0.21,
          0.35,
          0.09,
          (k + m) % 2 ? trim : "#50748e",
          true,
        );
        p(
          x + w * 0.503,
          j + 0.32,
          z + m * w * 0.25,
          0.09,
          0.34,
          w * 0.17,
          trim,
          true,
        );
      }
  }
  p(x, h + 0.26, z, w + 0.23, 0.19, w * 0.85 + 0.25, trim, true);
  p(x, h + 0.52, z, w * 0.68, 0.44, w * 0.56, "#455d72");
  if (h > 12) {
    p(x, h + 2, z, 0.14, 3, 0.14, "#b8daee");
    p(x, h + 3.5, z, 0.29, 0.34, 0.29, "#ff615b", true);
  }
}
function airfield(p: Part, x: number, z: number, w: number, h: number) {
  const rz = z - h * 0.23;
  p(x, 0.29, rz, w - 5, 0.09, 6.2, "#344453");
  p(x, 0.29, z + h * 0.065, w - 9, 0.08, 2.45, "#435664");
  for (let a = -w / 2 + 4; a <= w / 2 - 4; a += 2) {
    p(x + a, 0.39, rz, 1.1, 0.032, 0.19, cream, true);
    for (const s of [-1, 1]) {
      p(
        x + a,
        0.42,
        rz + s * 2.95,
        0.25,
        0.11,
        0.25,
        Math.abs(a) > w * 0.38 ? "#ff8450" : cream,
        true,
      );
      p(
        x + a,
        0.41,
        z + h * 0.065 + s * 1.18,
        0.21,
        0.07,
        0.21,
        "#58adff",
        true,
      );
    }
  }
  for (const sign of [-1, 1]) {
    for (let j = -4; j <= 4; j++)
      p(
        x + sign * (w / 2 - 7),
        0.39,
        rz + j * 0.49,
        3,
        0.03,
        0.23,
        cream,
        true,
      );
    p(x + sign * w * 0.36, 0.305, z - h * 0.085, 3, 0.06, h * 0.2, "#435664");
  }
  p(x, 0.28, z + h * 0.25, w - 11, 0.1, h * 0.4, "#495d6c");
  p(x - 3, 1.6, z + h * 0.38, w * 0.57, 2.68, 4.25, "#39607c");
  for (let j = -4; j <= 4; j++) {
    p(
      x - 3 + j * w * 0.063,
      3.1,
      z + h * 0.38,
      w * 0.061,
      0.45,
      4.5,
      "#91b1c8",
    );
    p(
      x - 3 + j * w * 0.063,
      2,
      z + h * 0.38 + 2.15,
      w * 0.053,
      0.52,
      0.09,
      gold,
      true,
    );
  }
  for (const a of [-24, -12, 0, 12, 24]) {
    p(x + a, 1.23, z + h * 0.305, 1.45, 1.1, 4.5, "#8aa9ba");
    p(x + a, 1.8, z + h * 0.305, 0.93, 0.05, 4.2, ice, true);
  }
  // Fuselage, swept wings, engines, horizontal stabilizers and fin.
  function plane(px: number, pz: number, yaw: number, s: number) {
    function box(
      a: number,
      b: number,
      y: number,
      dx: number,
      dz: number,
      dy: number,
      c: string,
      theta = 0,
    ) {
      p(
        px + (a * Math.cos(yaw) + b * Math.sin(yaw)) * s,
        0.4 + y * s,
        pz + (b * Math.cos(yaw) - a * Math.sin(yaw)) * s,
        dx * s,
        dy * s,
        dz * s,
        c,
        false,
        false,
        yaw + theta,
      );
    }
    box(0, 0, 0.76, 1.2, 9.4, 1.09, cream);
    box(0, -5, 0.76, 0.8, 0.83, 0.78, cream);
    box(0, -4.35, 1.28, 0.91, 0.71, 0.13, "#214071");
    box(0, 4.2, 1.7, 0.33, 1.93, 1.92, "#279bd5");
    for (const sign of [-1, 1]) {
      box(sign * 2.5, 0.48, 0.85, 4.9, 1.57, 0.24, cream, -0.36 * sign);
      box(sign * 1.6, -0.16, 0.46, 0.64, 1.75, 0.65, "#5687af");
      box(sign * 1.12, 4, 0.98, 2.2, 0.8, 0.24, cream, -0.2 * sign);
    }
  }
  plane(x + 7, rz, Math.PI / 2, 1.32);
  for (const a of [-23, -6, 11, 25]) plane(x + a, z + 7.3, Math.PI, 0.84);
  const tx = x + w * 0.39,
    tz = z + h * 0.31;
  p(tx, 4, tz, 1.75, 7.7, 1.75, "#a6b7bf", false, true);
  p(tx, 8, tz, 4, 1.45, 4, "#356a91", false, true);
  p(tx, 8.7, tz, 4.3, 0.23, 4.3, ice, true, true);
  p(tx, 9.76, tz, 0.18, 2, 0.18, "#b5d6de");
  p(tx, 10.8, tz, 0.38, 0.4, 0.38, "#ff7256", true);
}
function field(p: Part, x: number, z: number, large: boolean) {
  const w = large ? 22 : 19,
    h = large ? 12 : 10;
  for (let i = 0; i < 12; i++)
    p(
      x - w / 2 + ((i + 0.5) * w) / 12,
      0.33,
      z,
      w / 12 + 0.02,
      0.19,
      h,
      i % 2 ? "#319564" : "#267d55",
    );
  for (const s of [-1, 1]) {
    p(x, 0.45, z + s * (h / 2 - 0.55), w - 0.9, 0.045, 0.11, cream, true);
    p(x + s * (w / 2 - 2), 0.45, z, 0.1, 0.04, h * 0.53, cream, true);
    for (const sign of [-1, 1])
      p(
        x + s * (w / 2 - 1.25),
        0.45,
        z + sign * h * 0.26,
        1.52,
        0.04,
        0.1,
        cream,
        true,
      );
    p(x + s * (w / 2 - 0.5), 0.45, z, 0.1, 0.05, h - 1, cream, true);
    p(x + s * (w / 2 - 0.3), 1, z, 0.56, 1.1, 2.4, cream);
  }
  p(x, 0.45, z, 0.1, 0.04, h - 1, cream, true);
  p(x, 0.455, z, 3.3, 0.03, 3.3, cream, true, true);
  p(x, 0.49, z, 3.06, 0.024, 3.06, "#368d5b", false, true);
  if (large) {
    for (let j = 0; j < 64; j++) {
      const a = (j * tau) / 64;
      for (let k = 0; k < 6; k++) {
        const rx = 13.6 + k * 0.76,
          rz = 8.7 + k * 0.66,
          dx = rx * Math.sin(a),
          dz = rz * Math.cos(a);
        const width = (Math.hypot(dx, dz) * tau) / 64;
        p(
          x + rx * Math.cos(a),
          0.7 + k * 0.64,
          z + rz * Math.sin(a),
          width + 0.14,
          1.1,
          1.08,
          k === 5 ? "#a6b9cc" : k % 2 ? "#345e9c" : "#4278bb",
          false,
          false,
          -Math.atan2(dz, -dx),
        );
      }
      p(
        x + 17 * Math.cos(a),
        4.64,
        z + 11.8 * Math.sin(a),
        1.44,
        0.2,
        1.44,
        ice,
        true,
        true,
      );
    }
  }
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const tx = x + a * (large ? 13 : 11),
        tz = z + b * (large ? 8.5 : 6);
      p(tx, 3.5, tz, 0.2, 7, 0.2, "#8ea9c1");
      p(tx, 7, tz, 2.4, 0.63, 0.54, "#efffff", true);
    }
}
function mall(p: Part, x: number, z: number, w: number, h: number) {
  p(x, 2.37, z - h * 0.1, w - 6, 4.25, h * 0.56, "#7d6990");
  for (const y of [1.4, 3.35, 4.55])
    p(
      x,
      y,
      z - h * 0.1,
      w - 5.83,
      0.27,
      h * 0.56 + 0.2,
      y === 3.35 ? "#ec8cce" : gold,
      true,
    );
  p(x, 4.85, z - h * 0.1, w - 5.45, 0.5, h * 0.56 + 0.42, "#8fa2b2");
  p(x, 5.4, z - h * 0.1, 8, 1.45, 8, "#4895bb", false, true);
  p(x, 6.2, z - h * 0.1, 7.2, 0.19, 7.2, ice, true, true);
  p(x, 2.86, z + h * 0.18, 7, 5.42, 3, "#284862");
  p(x, 5.62, z + h * 0.18, 7.3, 0.28, 3.3, "#ffbf80", true);
  for (let j = -2; j <= 2; j++)
    p(x + j * 1.22, 2.7, z + h * 0.18 + 1.53, 0.2, 4.4, 0.2, ice, true);
  // Storefronts, glazed roof over the atrium, terrace and a freestanding entrance sign.
  const front = z + h * 0.18,
    roof = z - h * 0.1;
  for (const side of [-1, 1]) {
    for (let j = 5; j < w / 2 - 3.7; j += 1.65) {
      for (const y of [0.88, 2.38, 3.99]) {
        p(
          x + side * j,
          y,
          front + 0.03,
          1.44,
          y === 2.38 ? 1.38 : 0.81,
          0.12,
          "#30526f",
        );
        p(
          x + side * j,
          y - 0.24,
          front + 0.12,
          1.31,
          0.12,
          0.09,
          (Math.round(j) + side) % 3 ? cream : gold,
          true,
        );
      }
      p(x + side * (j + 0.77), 2.35, front + 0.12, 0.12, 4.4, 0.28, "#b3cad5");
    }
    for (let j = 0; j < 4; j++) {
      const a = x + side * (w / 2 - 3.35);
      const b = roof + (j - 1.5) * 2.2;
      p(a, 5.36, b, 0.7, 0.47, 1.85, "#455f6d");
      tree(p, x + side * (w / 2 - 1.38), z + (j - 2) * h * 0.2, 1.9);
    }
    for (let j = -2; j <= 2; j++) {
      p(
        x + side * (w / 4),
        5.2,
        roof + j * 1.28,
        w * 0.17,
        0.18,
        1.12,
        "#365b76",
      );
      for (const k of [-1, 0, 1])
        p(
          x + (side * w) / 4 + k * w * 0.047,
          5.31,
          roof + j * 1.28,
          0.055,
          0.05,
          1.1,
          "#9dcbd7",
        );
    }
  }
  for (let j = 0; j < 8; j++)
    p(
      x,
      6.33,
      roof,
      7.28,
      0.09,
      0.12,
      "#487b98",
      false,
      false,
      (j * Math.PI) / 8,
    );
  p(x, 6.4, roof, 1.4, 0.26, 1.4, "#e1faff", true, true);
  p(x, 6.79, front + 1, 7.25, 2.22, 0.34, "#142741");
  const sign = [
    "101001001000100",
    "111010101000100",
    "111011101000100",
    "101010101000100",
    "101010101110111",
  ];
  sign.forEach((row, i) =>
    [...row].forEach((pixel, k) => {
      if (pixel === "1")
        p(
          x + (k - 7) * 0.38,
          6.82 + (2 - i) * 0.36,
          front + 1.19,
          0.35,
          0.34,
          0.12,
          cream,
          true,
        );
    }),
  );
  for (let i = 0; i < Math.floor((w - 6) / 1.7); i++) {
    const a = x - w / 2 + 3 + i * 1.7;
    if (Math.abs(a + 0.8 - x) < 3.5) continue;
    p(a, 0.295, z + h * 0.346, 0.07, 0.03, 3.2, "#a4adb8");
    if (i % 4 !== 2) {
      p(
        a + 0.8,
        0.6,
        z + h * 0.346,
        1,
        0.6,
        2.15,
        ["#708aa0", "#9c504f", "#aec7d8"][i % 3],
      );
      p(a + 0.8, 0.98, z + h * 0.346, 0.9, 0.27, 1.21, "#304456");
    }
  }
  for (let j = -4; j <= 4; j++)
    p(x + 0.57 * j, 0.249, z + h * 0.387, 0.32, 0.031, h * 0.14, cream);
}
export function districts(data: Row, p: Part) {
  const { columns: cols, rows, landmarks, river, bridges } = data.rules;
  const px = (i: number) => (i - cols / 2) * 10,
    pz = (j: number) => (j - rows / 2) * 10;
  const occupied = new Set(data.entities.map((e: Row) => e.x + "," + e.z));
  const riverX = px(river[0] + river.length / 2);
  p(0, -0.75, 0, 660, 0.7, 610, "#071627");
  p(riverX, -0.23, 0, river.length * 10, 0.2, 480, "#165b79");
  for (let a = 0; a < 240; a++) {
    const z = a - 120;
    if (bridges.some((b: number) => Math.abs(pz(b) - z) < 2)) continue;
    p(
      riverX + Math.sin(a * 17) * 7.8,
      -0.11,
      z,
      1.5 + (a % 4),
      0.03,
      0.07,
      a % 3 ? "#388299" : "#57abbb",
      true,
    );
  }
  for (const i of [river[0], river[0] + river.length]) {
    p(px(i), -0.13, 0, 2.5, 0.24, rows * 10 + 2, "#384e61");
    for (let j = 0; j < rows; j++) {
      p(px(i), 0.14, pz(j) + 5, 0.22, 0.15, 1.4, ice, true);
    }
  }
  for (const [a, b, c, d] of data.roads) {
    const x = (px(a) + px(c)) / 2,
      z = (pz(b) + pz(d)) / 2,
      h = b === d;
    const big = h ? bridges.includes(b) : [5, 11, 15, 21].includes(a);
    const width = big ? 2.46 : 1.66;
    p(
      x,
      0,
      z,
      h ? 11.68 : width,
      0.1,
      h ? width : 11.68,
      big ? "#33465a" : "#243649",
    );
    for (const shift of [-3, 0, 3])
      p(
        x + (h ? shift : 0),
        0.09,
        z + (h ? 0 : shift),
        h ? 1.53 : 0.07,
        0.04,
        h ? 0.07 : 1.53,
        big ? "#c6aa6e" : "#7b8d99",
        true,
      );
    if (big)
      for (const s of [-1, 1]) {
        p(
          x + (h ? 0 : s),
          0.12,
          z + (h ? s : 0),
          h ? 7.9 : 0.075,
          0.065,
          h ? 0.075 : 7.9,
          "#efac5b",
          true,
        );
        if (h && river.includes(a)) {
          p(x, 0.33, z + s * 1.23, 10, 0.52, 0.18, "#9fbdd8");
          p(x, 0.65, z + s * 1.23, 10, 0.12, 0.13, gold, true);
        }
      }
    if ((a * 37 + b * 23 + (h ? 2 : 0)) % 5 === 1) {
      p(
        x + (h ? 0 : 0.45),
        0.32,
        z + (h ? 0.44 : 0),
        h ? 1.14 : 0.56,
        0.49,
        h ? 0.56 : 1.14,
        (a + b) % 2 ? "#ced4d5" : "#ac5946",
      );
      p(
        x + (h ? 0.54 : 0.45),
        0.4,
        z + (h ? 0.44 : 0.55),
        h ? 0.1 : 0.52,
        0.13,
        h ? 0.52 : 0.1,
        cream,
        true,
      );
    }
  }
  for (const zone of landmarks) {
    const [a, b, n, m] = zone.bounds,
      w = n * 10 - 2.7,
      h = m * 10 - 2.7,
      x = px(a + n / 2),
      z = pz(b + m / 2);
    for (let i = a; i < a + n; i++)
      for (let j = b; j < b + m; j++) occupied.add(i + "," + j);
    p(
      x,
      0.08,
      z,
      w,
      0.3,
      h,
      ["pitch", "stadium"].includes(zone.kind) ? "#19493d" : "#293f51",
    );
    if (zone.kind === "airport") airfield(p, x, z, w, h);
    if (zone.kind === "mall") mall(p, x, z, w, h);
    if (["stadium", "pitch"].includes(zone.kind))
      field(p, x, z, zone.kind === "stadium");
    if (zone.kind === "downtown")
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) {
          const t = (i + 1) * 3 + j + 1;
          tower(
            p,
            x + 10 * i,
            z + j * 10,
            [11, 18, 12, 21, 29, 13, 15, 22, 9][t],
            6.5,
            t,
          );
        }
  }
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      if (occupied.has(i + "," + j) || river.includes(i)) continue;
      const x = px(i + 0.5),
        z = pz(j + 0.5),
        seed = (i * 37 + j * 79 + i * j * 151) % 97;
      const park = seed % 6 === 0 || i === 11 || i === 14;
      p(x, 0.04, z, 7.5, 0.33, 7.5, park ? "#1c493c" : "#2a404a");
      if (park) {
        for (let a = 0; a < 7; a++)
          tree(
            p,
            x + Math.sin(seed + a * 9) * 2.8,
            z + Math.cos(seed + a * 27) * 2.7,
            1.15 + (a % 3) * 0.57,
          );
        p(x, 0.245, z, 0.75, 0.06, 7.45, "#b09b79");
      } else if ((j < 7 && i > 14 && seed % 2 === 0) || seed % 7 === 1) {
        tower(p, x, z, 3.3 + (seed % 7), 4.3 + (seed % 3), seed);
        tree(p, x - 2.9, z + 3, 1.6);
      } else if (seed % 4 === 3) {
        for (const a of [-1.8, 1.8])
          tower(p, x + a, z, 3.7 + (seed % 3), 3, seed);
      } else homes(p, x, z, seed);
    }
  // Subdued skyline beyond the accessible city.
  for (let i = -22; i < 23; i++)
    for (let j = -15; j <= 15; j++) {
      if ((Math.abs(i) < 14 && Math.abs(j) < 9) || Math.abs(i) < 2) continue;
      const seed = Math.abs(37 * i + 71 * j + i * j * 3);
      if (seed % 3 === 0) continue;
      const h = 1 + (seed % 9) * (j < -8 ? 1.3 : 0.42);
      p(i * 10, h / 2 - 0.3, j * 10, 6, h, 5, "#12283b");
      p(
        i * 10,
        h - 0.73,
        j * 10,
        6.06,
        0.15,
        5.06,
        seed % 3 === 1 ? "#355374" : "#866c51",
        true,
      );
    }
}
