// P = {seed, n, maxH, mode, a}
// mode 0: every height at random in [1, maxH]
// mode 1: gentle ground: heights in [base, base + a] around the middle of the range
// mode 2: a winding corridor. Even rows are low (heights 1..a); odd rows are a wall
//         of height maxH with one low gap, at the right end and the left end in
//         turn. The only gentle way through is very long. (The last row is low.)
// mode 3: a slope: height grows by `a` for each step right or down, plus noise 0..a
// mode 4: every height the same (maxH)
// mode 5: two plateaus: cells with i + j < n are in [1, a], the rest in [maxH - a, maxH]
// mode 6: like mode 2 but the corridor runs down the columns
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], maxH = P[2], mode = P[3], a = P[4];
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) {
    for (long long j = 0; j < n; j++) {
      long long h;
      if (mode == 0) h = pick(1, maxH);
      else if (mode == 1) h = maxH / 2 + pick(0, a);
      else if (mode == 2 || mode == 6) {
        long long row = mode == 2 ? i : j, col = mode == 2 ? j : i;
        bool wall = (row % 2 == 1) && row != n - 1;
        if (wall) {
          long long gap = ((row / 2) % 2 == 0) ? n - 1 : 0;
          wall = col != gap;
        }
        h = wall ? maxH : pick(1, a);
      }
      else if (mode == 3) { h = 1 + (i + j) * a + pick(0, a); if (h > maxH) h = maxH; }
      else if (mode == 4) h = maxH;
      else h = (i + j < n) ? pick(1, a) : pick(maxH - a, maxH);
      out += std::to_string(h);
      out += (j + 1 < n ? ' ' : '\n');
    }
  }
}
