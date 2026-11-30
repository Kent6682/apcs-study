// P = {seed, R, C, mode, percent}
// mode 0: random walls (percent of the cells), S in the top-left corner, G in the bottom-right corner.
// mode 1: a snake: every odd row is a wall with one gap, alternating between the right and the left end,
//         so the only way is very long (about R * C / 2 steps).
// mode 2: no walls at all: the answer is R - 1 + C - 1.
// mode 3: random walls, but G is closed in by a ring of walls: the answer is -1.
// mode 4: random walls, S and G at random places.
// The grid is kept in one string, cell (r, c) at r * C + c (only <string> is available here).
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long R = P[1], C = P[2], mode = P[3], percent = P[4];
  std::string g((size_t)(R * C), '.');
  for (long long r = 0; r < R; r++) {
    for (long long c = 0; c < C; c++) {
      char v = '.';
      if (mode == 1) {
        if (r % 2 == 1) {
          long long gap = ((r / 2) % 2 == 0) ? C - 1 : 0;
          v = (c == gap) ? '.' : '#';
        }
      } else if (mode != 2) {
        if (pick(1, 100) <= percent) v = '#';
      }
      g[r * C + c] = v;
    }
  }
  long long sr = 0, sc = 0, gr = R - 1, gc = C - 1;
  if (mode == 4) {
    sr = pick(0, R - 1);
    sc = pick(0, C - 1);
    do { gr = pick(0, R - 1); gc = pick(0, C - 1); } while (gr == sr && gc == sc);
  }
  if (mode == 3) {
    gr = R / 2;
    gc = C / 2;
    for (long long r = gr - 1; r <= gr + 1; r++)
      for (long long c = gc - 1; c <= gc + 1; c++)
        if (r >= 0 && r < R && c >= 0 && c < C) g[r * C + c] = '#';
  }
  g[sr * C + sc] = 'S';
  g[gr * C + gc] = 'G';
  out.reserve((size_t)(R * (C + 1) + 32));
  out += std::to_string(R) + " " + std::to_string(C) + "\n";
  for (long long r = 0; r < R; r++) {
    out.append(g, (size_t)(r * C), (size_t)C);
    out += '\n';
  }
}
