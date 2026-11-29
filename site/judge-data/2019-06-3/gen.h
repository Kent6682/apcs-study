// P = {seed, m, n, mode, a, extra}
// Every string lists the characters of its set in a random order, followed by up to
// `extra` more copies of characters of the set (so characters repeat).
// mode 0: no two strings have the same set. The sets without character m come from
//         a list of different sets; for `a` per cent of them the complement is put in
//         as well. (Needs about n <= 2^(m-1).)
// mode 1: sets may repeat: `a` different sets are drawn at random, and every string
//         is one of them or its complement, half and half. With a = 1 the answer
//         is about (n / 2)^2.
// mode 2: like mode 1, but only a tenth of the strings take a complement, and another
//         tenth take a complement with one character too many or one missing.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long m = P[1], n = P[2], mode = P[3], a = P[4], extra = P[5];
  unsigned long long full = (1ULL << m) - 1, low = (1ULL << (m - 1)) - 1;
  unsigned long long* sets = new unsigned long long[n];
  long long count = 0;
  if (mode == 0) {
    // i -> (i * mul + add) mod 2^(m-1) runs through all sets without character m, each once
    unsigned long long mul = (rnd() | 1ULL) & low, add = rnd() & low;
    if (mul == 0) mul = 1;
    for (unsigned long long i = 0; count < n && i <= low; i++) {
      unsigned long long base = (i * mul + add) & low;
      if (base == 0) continue;                       // the empty set is not a string
      sets[count++] = base;
      if (count < n && pick(1, 100) <= a) sets[count++] = full ^ base;
    }
    n = count;                                       // fewer when the list ran out
  } else {
    unsigned long long* pool = new unsigned long long[a];
    for (long long i = 0; i < a; i++) {
      unsigned long long v;
      do { v = rnd() & full; } while (v == 0 || v == full);
      pool[i] = v;
    }
    for (long long i = 0; i < n; i++) {
      unsigned long long v = pool[pick(0, a - 1)];
      if (mode == 1) { if (pick(0, 1)) v = full ^ v; }
      else {
        long long roll = pick(1, 10);
        if (roll == 1) v = full ^ v;
        else if (roll == 2) { v = (full ^ v) ^ (1ULL << pick(0, m - 1)); if (v == 0) v = 1; }
      }
      sets[count++] = v;
    }
    delete[] pool;
  }
  for (long long i = n - 1; i >= 1; i--) { long long o = pick(0, i); unsigned long long t = sets[i]; sets[i] = sets[o]; sets[o] = t; }
  out.reserve((size_t)(n * (m / 2 + extra / 2 + 3) + 64));
  out += std::to_string(m) + " " + std::to_string(n) + "\n";
  char letters[40];
  for (long long i = 0; i < n; i++) {
    int len = 0;
    for (int b = 0; b < m; b++) if (sets[i] >> b & 1ULL) letters[len++] = (char)(b < 26 ? 'A' + b : 'a' + (b - 26));
    for (int k = len - 1; k >= 1; k--) { int o = (int)pick(0, k); char t = letters[k]; letters[k] = letters[o]; letters[o] = t; }
    out.append(letters, (size_t)len);
    for (long long k = pick(0, extra); k > 0; k--) out += letters[pick(0, len - 1)];
    out += '\n';
  }
  delete[] sets;
}
