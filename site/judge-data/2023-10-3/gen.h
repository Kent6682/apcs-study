// P = {seed, n, m, mode, a, b}
// mode 1: one pipe that snakes through every cell row by row (needs m >= 2),
//         then `a` random cells are overwritten, which cuts it into pieces.
//         b = 1: an overwriting cell may be an X; otherwise only 0 or I.
// mode 2: every cell at random. a = how many cells per thousand are 0,
//         b = 1: X is allowed.
// mode 3: a field of X. a = holes per thousand, b = per thousand of the other
//         cells that hold a random pipe that is not X.
// mode 4: rings inside rings, then `a` random cells are overwritten with 0.
// mode 5: like mode 1 but the pipe runs column by column (needs n >= 2).
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], mode = P[3], a = P[4], b = P[5];
  char* g = new char[n * m];
  const char* plain = "FH7ILJ";

  if (mode == 1) {
    for (long long i = 0; i < n; i++)
      for (long long j = 0; j < m; j++) {
        char ch = 'H';
        if (i % 2 == 0) {                 // runs left to right
          if (j == 0 && i > 0) ch = 'L';
          if (j == m - 1 && i + 1 < n) ch = '7';
        } else {                          // runs right to left
          if (j == m - 1) ch = 'J';
          if (j == 0 && i + 1 < n) ch = 'F';
        }
        g[i * m + j] = ch;
      }
    for (long long t = 0; t < a; t++) {
      long long at = pick(0, n * m - 1);
      long long kind = pick(0, b ? 2 : 1);
      g[at] = kind == 0 ? '0' : kind == 1 ? 'I' : 'X';
    }
  } else if (mode == 5) {
    for (long long i = 0; i < n; i++)
      for (long long j = 0; j < m; j++) {
        char ch = 'I';
        if (j % 2 == 0) {                 // runs top to bottom
          if (i == 0 && j > 0) ch = '7';
          if (i == n - 1 && j + 1 < m) ch = 'L';
        } else {                          // runs bottom to top
          if (i == n - 1) ch = 'J';
          if (i == 0 && j + 1 < m) ch = 'F';
        }
        g[i * m + j] = ch;
      }
    for (long long t = 0; t < a; t++) {
      long long at = pick(0, n * m - 1);
      long long kind = pick(0, b ? 2 : 1);
      g[at] = kind == 0 ? '0' : kind == 1 ? 'H' : 'X';
    }
  } else if (mode == 2) {
    for (long long i = 0; i < n * m; i++) {
      if (pick(0, 999) < a) g[i] = '0';
      else if (b && pick(0, 6) == 0) g[i] = 'X';
      else g[i] = plain[pick(0, 5)];
    }
  } else if (mode == 3) {
    for (long long i = 0; i < n * m; i++) {
      if (pick(0, 999) < a) g[i] = '0';
      else if (pick(0, 999) < b) g[i] = plain[pick(0, 5)];
      else g[i] = 'X';
    }
  } else {
    for (long long i = 0; i < n; i++)
      for (long long j = 0; j < m; j++) {
        long long top = i, bottom = n - 1 - i, left = j, right = m - 1 - j;
        long long ring = top;
        if (bottom < ring) ring = bottom;
        if (left < ring) ring = left;
        if (right < ring) ring = right;
        long long r0 = ring, r1 = n - 1 - ring, c0 = ring, c1 = m - 1 - ring;
        char ch;
        if (r0 == r1 || c0 == c1) ch = '0';                    // the middle is too thin for a ring
        else if (i == r0 && j == c0) ch = 'F';
        else if (i == r0 && j == c1) ch = '7';
        else if (i == r1 && j == c0) ch = 'L';
        else if (i == r1 && j == c1) ch = 'J';
        else if (i == r0 || i == r1) ch = 'H';
        else ch = 'I';
        g[i * m + j] = ch;
      }
    for (long long t = 0; t < a; t++) g[pick(0, n * m - 1)] = '0';
  }

  // the statement promises at least one pipe
  bool any = false;
  for (long long i = 0; i < n * m; i++) if (g[i] != '0') any = true;
  if (!any) g[0] = 'H';

  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < n; i++) {
    out.append(g + i * m, (size_t)m);
    out += '\n';
  }
  delete[] g;
}
