// P = {seed, n, mode, a}
// mode 0: a random permutation.
// mode 1: one cycle through everybody.
// mode 2: everybody is their own friend.
// mode 3: cycles of length a (the last one may be shorter), the people of a cycle
//         scattered over the numbers.
// mode 4: pairs and singles: about a per cent of the people are in pairs.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], a = P[3];
  long long* order = new long long[n];     // a random order of the people
  long long* to = new long long[n];
  for (long long i = 0; i < n; i++) order[i] = i;
  for (long long i = n - 1; i >= 1; i--) { long long o = pick(0, i); long long t = order[i]; order[i] = order[o]; order[o] = t; }
  if (mode == 0) {
    // order itself, read as "the friend of i is order[i]"
    for (long long i = 0; i < n; i++) to[i] = order[i];
  } else if (mode == 2) {
    for (long long i = 0; i < n; i++) to[i] = i;
  } else {
    long long len = (mode == 1) ? n : (mode == 3) ? a : 0;
    long long i = 0;
    while (i < n) {
      long long size = len;
      if (mode == 4) size = (pick(1, 100) <= a) ? 2 : 1;
      if (size > n - i) size = n - i;
      for (long long j = 0; j < size; j++) to[order[i + j]] = order[i + (j + 1) % size];
      i += size;
    }
  }
  out.reserve((size_t)(n * 7 + 16));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(to[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] order;
  delete[] to;
}
