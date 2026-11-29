// P = {seed, limit, maxDepth, growPermille, evenOnly, maxId, idMode}
// Writes the record of a cave directly, branch by branch, with at most `limit`
// numbers and no chamber deeper than maxDepth (the entrance is depth 1).
// growPermille: how often a branch leads to a chamber rather than a dead end.
// A chamber is only opened when its own branches can still be written within
// the limit, so the record always closes properly.
// evenOnly 1: every chamber number is even.
// idMode 0: numbers at random in [1, maxId];
// idMode 1: 1 on odd depths and maxId on even depths (the largest differences);
// idMode 2: numbers close together, in [maxId - 9, maxId].
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long limit = P[1], maxDepth = P[2], grow = P[3], evenOnly = P[4], maxId = P[5], idMode = P[6];
  int left[64];            // branches not yet written, for every chamber we are inside
  long long depth = 0;     // how many chambers we are inside
  long long written = 0, openSlots = 1;   // the entrance is the first slot to fill
  out.reserve((size_t)(limit * 4 + 16));

  while (openSlots > 0) {
    // the first six levels are always chambers, so that a cave cannot die out near the entrance
    bool make = depth == 0 || (depth < maxDepth && (depth < 6 || pick(0, 999) < grow));
    long long id = 0;
    int branches = 0;
    if (make) {
      if (idMode == 1) id = ((depth + 1) % 2) ? 1 : maxId;
      else if (idMode == 2) id = pick(maxId - 9, maxId);
      else id = pick(1, maxId);
      if (evenOnly && id % 2) id = (id + 1 <= maxId) ? id + 1 : id - 1;
      branches = (id % 2 == 0) ? 2 : 3;
      if (written + 1 + (openSlots - 1 + branches) > limit) make = false;
    }
    openSlots--;
    if (depth > 0) left[depth - 1]--;
    if (written > 0) out += ' ';
    written++;
    if (make) {
      out += std::to_string(id);
      left[depth++] = branches;
      openSlots += branches;
    } else out += '0';
    while (depth > 0 && left[depth - 1] == 0) depth--;
  }
  out += '\n';
}
