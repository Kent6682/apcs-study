// P = {seed, mode, n, W, H, a}
// No arrangement of mirrors can trap the beam: a reflection can be run backwards,
// so a beam that comes in from outside always leaves again.
// mode 0: n mirrors on different points picked at random with 1 <= x <= W and
//         -H <= y <= H (needs W * (2H + 1) <= 2^27 for the bitmap), random kinds.
// mode 1: a full block: every point with 1 <= x <= W and -H <= y < H has a mirror
//         (n is ignored); `a` per thousand are "/".
// mode 2: a zigzag. The beam runs right along y = 0 to x = 30000, goes up one row,
//         runs back to x = 1, goes up one row, and so on for `a` rows: far between
//         mirrors, 2 reflections a row. The other n - 2a + 1 mirrors are placed
//         below y = 0 where the beam never comes.
// mode 3: the same zigzag going down; the other mirrors are above y = 0.
// mode 4: a staircase: "/" mirrors at (1, 0), (1, 1), (2, 1), (2, 2), ... for `a` steps. The beam
//         turns at every one of them and they are right next to each other. The other mirrors
//         are below y = 0.
// mode 5: the same staircase going down, built of "\" mirrors; the others are above y = 0.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long mode = P[1], n = P[2], W = P[3], H = P[4], a = P[5];
  long long cap = mode == 1 ? W * 2 * H : n;
  int* xs = new int[cap + 4];
  int* ys = new int[cap + 4];
  char* ts = new char[cap + 4];
  long long count = 0;

  if (mode == 0) {
    long long cells = W * (2 * H + 1);
    unsigned long long* taken = new unsigned long long[cells / 64 + 1];
    for (long long i = 0; i <= cells / 64; i++) taken[i] = 0;
    while (count < n) {
      long long at = pick(0, cells - 1);
      if (taken[at / 64] >> (at % 64) & 1ULL) continue;
      taken[at / 64] |= 1ULL << (at % 64);
      xs[count] = (int)(at % W) + 1;
      ys[count] = (int)(at / W - H);
      ts[count] = (char)pick(0, 1);
      count++;
    }
    delete[] taken;
  } else if (mode == 1) {
    for (long long x = 1; x <= W; x++)
      for (long long y = -H; y < H; y++) {
        xs[count] = (int)x; ys[count] = (int)y; ts[count] = pick(0, 999) < a ? 0 : 1;
        count++;
      }
  } else if (mode == 4 || mode == 5) {
    long long up = mode == 4 ? 1 : -1;
    char kind = (char)(mode == 4 ? 0 : 1);
    for (long long q = 1; q <= a && count + 2 <= n; q++) {
      xs[count] = (int)q; ys[count] = (int)(up * (q - 1)); ts[count] = kind; count++;
      xs[count] = (int)q; ys[count] = (int)(up * q); ts[count] = kind; count++;
    }
    long long area = 30000LL * 30000LL, step = 400000007LL, at = pick(0, area - 1);
    while (count < n) {
      at = (at + step) % area;
      xs[count] = (int)(at % 30000) + 1;
      ys[count] = (int)(-up * (at / 30000 + 1));
      ts[count] = (char)pick(0, 1);
      count++;
    }
  } else {
    long long up = mode == 2 ? 1 : -1;
    // right end of row r: turns the beam to the next row, then back to the left;
    // left end: the same on the way back
    for (long long r = 0; r < a && count + 2 <= n; r++) {
      long long y = up * r;
      bool even = r % 2 == 0;
      // going up:   "/" sends right->up and up->right, "\" sends up->left and left->up
      // going down: the kinds swap
      char toNext = (char)((mode == 2) ? 0 : 1), back = (char)((mode == 2) ? 1 : 0);
      xs[count] = 30000; ys[count] = (int)y; ts[count] = even ? toNext : back; count++;
      if (r > 0) { xs[count] = 1; ys[count] = (int)y; ts[count] = even ? toNext : back; count++; }
    }
    // the rest: on the other side of y = 0, on points i * step (mod area), all different
    long long area = 30000LL * 30000LL, step = 400000007LL, at = pick(0, area - 1);
    while (count < n) {
      at = (at + step) % area;
      xs[count] = (int)(at % 30000) + 1;
      ys[count] = (int)(-up * (at / 30000 + 1));
      ts[count] = (char)pick(0, 1);
      count++;
    }
  }

  for (long long i = count - 1; i > 0; i--) {
    long long j = pick(0, i);
    int t = xs[i]; xs[i] = xs[j]; xs[j] = t;
    t = ys[i]; ys[i] = ys[j]; ys[j] = t;
    char c = ts[i]; ts[i] = ts[j]; ts[j] = c;
  }
  out.reserve((size_t)(count * 16 + 16));
  out += std::to_string(count) + "\n";
  for (long long i = 0; i < count; i++) {
    out += std::to_string(xs[i]); out += ' ';
    out += std::to_string(ys[i]); out += ' ';
    out += (char)('0' + ts[i]); out += '\n';
  }
  delete[] xs; delete[] ys; delete[] ts;
}
