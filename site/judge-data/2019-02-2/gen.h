// P = {seed, n, k, mode, a}
// Every cell whose position is a multiple of 10001 stays white for ever ("wall"),
// so no red run can become longer than 10000. k is lowered when there are not
// enough white cells to paint.
// mode 0: every other cell is red with a chance of `a` per cent; k random white
//         cells are painted in a random order.
// mode 1: all white; the cells are painted from left to right (one run grows).
// mode 2: odd positions red, even positions white; the white ones are painted in
//         a random order (runs of 1 join into longer ones).
// mode 3: runs of `a` red cells; between two runs there is one white cell, which is
//         in turn a cell that will be painted and a cell that stays white. Painting
//         joins two runs into one of 2a + 1. (Needs 2a + 1 <= 10000.)
// mode 4: all white; k random cells are painted in a random order.
// mode 5: runs of `a` red cells with five white cells between two runs. Only the
//         middle one of the five may be painted at first (it makes a run of 1 while
//         all other runs are long), then its two neighbours, then the outer two
//         (which join everything): the order of painting is by distance from the
//         middle, random among cells of the same distance. (Needs 2a + 5 <= 10000.)
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], mode = P[3], a = P[4];
  char* red = new char[n + 1];
  long long* open = new long long[n + 1];    // white cells that may be painted
  long long count = 0;
  for (long long i = 1; i <= n; i++) {
    bool wall = (i % 10001 == 0);
    red[i] = 0;
    bool paintable = !wall;
    if (mode == 0) { if (!wall && pick(1, 100) <= a) red[i] = 1; }
    else if (mode == 2) { if (!wall && i % 2 == 1) red[i] = 1; }
    else if (mode == 3) {
      long long at = (i - 1) % (2 * a + 2);          // a red, 1 to paint, a red, 1 that stays white
      if (at < a || (at > a && at < 2 * a + 1)) red[i] = 1;
      paintable = (at == a);
    }
    else if (mode == 5) {
      long long at = (i - 1) % (2 * a + 6);          // a red, 5 white to paint, a red, 1 that stays white
      if (at < a || (at >= a + 5 && at < 2 * a + 5)) red[i] = 1;
      paintable = (at >= a && at < a + 5);
    }
    if (red[i] == 0 && paintable) open[count++] = i;
  }
  if (k > count) k = count;
  if (mode == 5) {
    // all middle cells first (in a random order), then the cells next to them, then the outer ones
    long long groups = count / 5, at = 0;
    long long* sorted = new long long[count];
    for (long long ring = 0; ring < 3; ring++) {
      long long from = at;
      for (long long gI = 0; gI < groups; gI++) {
        if (ring == 0) sorted[at++] = open[gI * 5 + 2];
        else { sorted[at++] = open[gI * 5 + 2 - ring]; sorted[at++] = open[gI * 5 + 2 + ring]; }
      }
      for (long long i = at - 1; i > from; i--) { long long o = pick(from, i); long long t = sorted[i]; sorted[i] = sorted[o]; sorted[o] = t; }
    }
    count = at;
    for (long long i = 0; i < count; i++) open[i] = sorted[i];
    delete[] sorted;
    if (k > count) k = count;
  } else if (mode != 1) for (long long i = 0; i < k; i++) { long long o = pick(i, count - 1); long long t = open[i]; open[i] = open[o]; open[o] = t; }
  out.reserve((size_t)(n * 2 + k * 7 + 32));
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 1; i <= n; i++) { out += (char)('0' + red[i]); out += (i < n ? ' ' : '\n'); }
  for (long long i = 0; i < k; i++) { out += std::to_string(open[i]); if (i + 1 < k) out += ' '; }
  out += '\n';
  delete[] red;
  delete[] open;
}
