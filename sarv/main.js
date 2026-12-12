import {
  ICONS,
  el,
  iconButton,
  setUiLanguage,
  t,
  toast
} from "./chunks/chunk-J3PN2ENE.js";
import "./chunks/chunk-5J3HIRIZ.js";

// node_modules/@tiptap/core/dist/rolldown-runtime-D7D4PA-g.js
var __defProp = Object.defineProperty, __exportAll = (all, no_symbols) => {
  let target = {};
  for (var name in all) __defProp(target, name, {
    get: all[name],
    enumerable: !0
  });
  return no_symbols || __defProp(target, Symbol.toStringTag, { value: "Module" }), target;
};

// node_modules/orderedmap/dist/index.js
function OrderedMap(content) {
  this.content = content;
}
OrderedMap.prototype = {
  constructor: OrderedMap,
  find: function(key4) {
    for (var i = 0; i < this.content.length; i += 2)
      if (this.content[i] === key4) return i;
    return -1;
  },
  // :: (string) → ?any
  // Retrieve the value stored under `key`, or return undefined when
  // no such key exists.
  get: function(key4) {
    var found2 = this.find(key4);
    return found2 == -1 ? void 0 : this.content[found2 + 1];
  },
  // :: (string, any, ?string) → OrderedMap
  // Create a new map by replacing the value of `key` with a new
  // value, or adding a binding to the end of the map. If `newKey` is
  // given, the key of the binding will be replaced with that key.
  update: function(key4, value, newKey) {
    var self = newKey && newKey != key4 ? this.remove(newKey) : this, found2 = self.find(key4), content = self.content.slice();
    return found2 == -1 ? content.push(newKey || key4, value) : (content[found2 + 1] = value, newKey && (content[found2] = newKey)), new OrderedMap(content);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(key4) {
    var found2 = this.find(key4);
    if (found2 == -1) return this;
    var content = this.content.slice();
    return content.splice(found2, 2), new OrderedMap(content);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(key4, value) {
    return new OrderedMap([key4, value].concat(this.remove(key4).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(key4, value) {
    var content = this.remove(key4).content.slice();
    return content.push(key4, value), new OrderedMap(content);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(place, key4, value) {
    var without = this.remove(key4), content = without.content.slice(), found2 = without.find(place);
    return content.splice(found2 == -1 ? content.length : found2, 0, key4, value), new OrderedMap(content);
  },
  // :: ((key: string, value: any))
  // Call the given function for each key/value pair in the map, in
  // order.
  forEach: function(f) {
    for (var i = 0; i < this.content.length; i += 2)
      f(this.content[i], this.content[i + 1]);
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by prepending the keys in this map that don't
  // appear in `map` before the keys in `map`.
  prepend: function(map2) {
    return map2 = OrderedMap.from(map2), map2.size ? new OrderedMap(map2.content.concat(this.subtract(map2).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(map2) {
    return map2 = OrderedMap.from(map2), map2.size ? new OrderedMap(this.subtract(map2).content.concat(map2.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(map2) {
    var result = this;
    map2 = OrderedMap.from(map2);
    for (var i = 0; i < map2.content.length; i += 2)
      result = result.remove(map2.content[i]);
    return result;
  },
  // :: () → Object
  // Turn ordered map into a plain object.
  toObject: function() {
    var result = {};
    return this.forEach(function(key4, value) {
      result[key4] = value;
    }), result;
  },
  // :: number
  // The amount of keys in this map.
  get size() {
    return this.content.length >> 1;
  }
};
OrderedMap.from = function(value) {
  if (value instanceof OrderedMap) return value;
  var content = [];
  if (value) for (var prop in value) content.push(prop, value[prop]);
  return new OrderedMap(content);
};
var dist_default = OrderedMap;

// node_modules/prosemirror-model/dist/index.js
function findDiffStart(a, b, pos) {
  for (let i = 0; ; i++) {
    if (i == a.childCount || i == b.childCount)
      return a.childCount == b.childCount ? null : pos;
    let childA = a.child(i), childB = b.child(i);
    if (childA == childB) {
      pos += childA.nodeSize;
      continue;
    }
    if (!childA.sameMarkup(childB))
      return pos;
    if (childA.isText && childA.text != childB.text) {
      let tA = childA.text, tB = childB.text, j2 = 0;
      for (; tA[j2] == tB[j2]; j2++)
        pos++;
      return j2 && j2 < tA.length && j2 < tB.length && surrogateHigh(tA.charCodeAt(j2 - 1)) && surrogateLow(tA.charCodeAt(j2)) && pos--, pos;
    }
    if (childA.content.size || childB.content.size) {
      let inner = findDiffStart(childA.content, childB.content, pos + 1);
      if (inner != null)
        return inner;
    }
    pos += childA.nodeSize;
  }
}
function findDiffEnd(a, b, posA, posB) {
  for (let iA = a.childCount, iB = b.childCount; ; ) {
    if (iA == 0 || iB == 0)
      return iA == iB ? null : { a: posA, b: posB };
    let childA = a.child(--iA), childB = b.child(--iB), size = childA.nodeSize;
    if (childA == childB) {
      posA -= size, posB -= size;
      continue;
    }
    if (!childA.sameMarkup(childB))
      return { a: posA, b: posB };
    if (childA.isText && childA.text != childB.text) {
      let tA = childA.text, tB = childB.text, iA2 = tA.length, iB2 = tB.length;
      for (; iA2 > 0 && iB2 > 0 && tA[iA2 - 1] == tB[iB2 - 1]; )
        iA2--, iB2--, posA--, posB--;
      return iA2 && iB2 && iA2 < tA.length && surrogateHigh(tA.charCodeAt(iA2 - 1)) && surrogateLow(tA.charCodeAt(iA2)) && (posA++, posB++), { a: posA, b: posB };
    }
    if (childA.content.size || childB.content.size) {
      let inner = findDiffEnd(childA.content, childB.content, posA - 1, posB - 1);
      if (inner)
        return inner;
    }
    posA -= size, posB -= size;
  }
}
function surrogateLow(ch) {
  return ch >= 56320 && ch < 57344;
}
function surrogateHigh(ch) {
  return ch >= 55296 && ch < 56320;
}
var Fragment = class _Fragment {
  /**
  @internal
  */
  constructor(content, size) {
    if (this.content = content, this.size = size || 0, size == null)
      for (let i = 0; i < content.length; i++)
        this.size += content[i].nodeSize;
  }
  /**
  Invoke a callback for all descendant nodes between the given two
  positions (relative to start of this fragment). Doesn't descend
  into a node when the callback returns `false`.
  */
  nodesBetween(from2, to, f, nodeStart = 0, parent) {
    for (let i = 0, pos = 0; pos < to; i++) {
      let child = this.content[i], end = pos + child.nodeSize;
      if (end > from2 && f(child, nodeStart + pos, parent || null, i) !== !1 && child.content.size) {
        let start2 = pos + 1;
        child.nodesBetween(Math.max(0, from2 - start2), Math.min(child.content.size, to - start2), f, nodeStart + start2);
      }
      pos = end;
    }
  }
  /**
  Call the given callback for every descendant node. `pos` will be
  relative to the start of the fragment. The callback may return
  `false` to prevent traversal of a given node's children.
  */
  descendants(f) {
    this.nodesBetween(0, this.size, f);
  }
  /**
  Extract the text between `from` and `to`. See the same method on
  [`Node`](https://prosemirror.net/docs/ref/#model.Node.textBetween).
  */
  textBetween(from2, to, blockSeparator, leafText) {
    let text2 = "", first2 = !0;
    return this.nodesBetween(from2, to, (node, pos) => {
      let nodeText = node.isText ? node.text.slice(Math.max(from2, pos) - pos, to - pos) : node.isLeaf ? leafText ? typeof leafText == "function" ? leafText(node) : leafText : node.type.spec.leafText ? node.type.spec.leafText(node) : "" : "";
      node.isBlock && (node.isLeaf && nodeText || node.isTextblock) && blockSeparator && (first2 ? first2 = !1 : text2 += blockSeparator), text2 += nodeText;
    }, 0), text2;
  }
  /**
  Create a new fragment containing the combined content of this
  fragment and the other.
  */
  append(other) {
    if (!other.size)
      return this;
    if (!this.size)
      return other;
    let last = this.lastChild, first2 = other.firstChild, content = this.content.slice(), i = 0;
    for (last.isText && last.sameMarkup(first2) && (content[content.length - 1] = last.withText(last.text + first2.text), i = 1); i < other.content.length; i++)
      content.push(other.content[i]);
    return new _Fragment(content, this.size + other.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(from2, to = this.size) {
    if (from2 == 0 && to == this.size)
      return this;
    let result = [], size = 0;
    if (to > from2)
      for (let i = 0, pos = 0; pos < to; i++) {
        let child = this.content[i], end = pos + child.nodeSize;
        end > from2 && ((pos < from2 || end > to) && (child.isText ? child = child.cut(Math.max(0, from2 - pos), Math.min(child.text.length, to - pos)) : child = child.cut(Math.max(0, from2 - pos - 1), Math.min(child.content.size, to - pos - 1))), result.push(child), size += child.nodeSize), pos = end;
      }
    return new _Fragment(result, size);
  }
  /**
  @internal
  */
  cutByIndex(from2, to) {
    return from2 == to ? _Fragment.empty : from2 == 0 && to == this.content.length ? this : new _Fragment(this.content.slice(from2, to));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(index, node) {
    let current = this.content[index];
    if (current == node)
      return this;
    let copy2 = this.content.slice(), size = this.size + node.nodeSize - current.nodeSize;
    return copy2[index] = node, new _Fragment(copy2, size);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(node) {
    return new _Fragment([node].concat(this.content), this.size + node.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(node) {
    return new _Fragment(this.content.concat(node), this.size + node.nodeSize);
  }
  /**
  Compare this fragment to another one.
  */
  eq(other) {
    if (this.content.length != other.content.length)
      return !1;
    for (let i = 0; i < this.content.length; i++)
      if (!this.content[i].eq(other.content[i]))
        return !1;
    return !0;
  }
  /**
  The first child of the fragment, or `null` if it is empty.
  */
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  /**
  The last child of the fragment, or `null` if it is empty.
  */
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  /**
  The number of child nodes in this fragment.
  */
  get childCount() {
    return this.content.length;
  }
  /**
  Get the child node at the given index. Raise an error when the
  index is out of range.
  */
  child(index) {
    let found2 = this.content[index];
    if (!found2)
      throw new RangeError("Index " + index + " out of range for " + this);
    return found2;
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(index) {
    return this.content[index] || null;
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(f) {
    for (let i = 0, p = 0; i < this.content.length; i++) {
      let child = this.content[i];
      f(child, p, i), p += child.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(other, pos = 0) {
    return findDiffStart(this, other, pos);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(other, pos = this.size, otherPos = other.size) {
    return findDiffEnd(this, other, pos, otherPos);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(pos) {
    if (pos == 0)
      return retIndex(0, pos);
    if (pos == this.size)
      return retIndex(this.content.length, pos);
    if (pos > this.size || pos < 0)
      throw new RangeError(`Position ${pos} outside of fragment (${this})`);
    for (let i = 0, curPos = 0; ; i++) {
      let cur = this.child(i), end = curPos + cur.nodeSize;
      if (end >= pos)
        return end == pos ? retIndex(i + 1, end) : retIndex(i, curPos);
      curPos = end;
    }
  }
  /**
  Return a debugging string that describes this fragment.
  */
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  /**
  @internal
  */
  toStringInner() {
    return this.content.join(", ");
  }
  /**
  Create a JSON-serializeable representation of this fragment.
  */
  toJSON() {
    return this.content.length ? this.content.map((n) => n.toJSON()) : null;
  }
  /**
  Deserialize a fragment from its JSON representation.
  */
  static fromJSON(schema, value) {
    if (!value)
      return _Fragment.empty;
    if (!Array.isArray(value))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return _Fragment.fromArray(value.map(schema.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(array) {
    if (!array.length)
      return _Fragment.empty;
    let joined, size = 0;
    for (let i = 0; i < array.length; i++) {
      let node = array[i];
      size += node.nodeSize, i && node.isText && array[i - 1].sameMarkup(node) ? (joined || (joined = array.slice(0, i)), joined[joined.length - 1] = node.withText(joined[joined.length - 1].text + node.text)) : joined && joined.push(node);
    }
    return new _Fragment(joined || array, size);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(nodes) {
    if (!nodes)
      return _Fragment.empty;
    if (nodes instanceof _Fragment)
      return nodes;
    if (Array.isArray(nodes))
      return this.fromArray(nodes);
    if (nodes.attrs)
      return new _Fragment([nodes], nodes.nodeSize);
    throw new RangeError("Can not convert " + nodes + " to a Fragment" + (nodes.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
};
Fragment.empty = new Fragment([], 0);
var found = { index: 0, offset: 0 };
function retIndex(index, offset) {
  return found.index = index, found.offset = offset, found;
}
function compareDeep(a, b) {
  if (a === b)
    return !0;
  if (!(a && typeof a == "object") || !(b && typeof b == "object"))
    return !1;
  let array = Array.isArray(a);
  if (Array.isArray(b) != array)
    return !1;
  if (array) {
    if (a.length != b.length)
      return !1;
    for (let i = 0; i < a.length; i++)
      if (!compareDeep(a[i], b[i]))
        return !1;
  } else {
    for (let p in a)
      if (!(p in b) || !compareDeep(a[p], b[p]))
        return !1;
    for (let p in b)
      if (!(p in a))
        return !1;
  }
  return !0;
}
var Mark = class _Mark {
  /**
  @internal
  */
  constructor(type, attrs) {
    this.type = type, this.attrs = attrs;
  }
  /**
  Given a set of marks, create a new set which contains this one as
  well, in the right position. If this mark is already in the set,
  the set itself is returned. If any marks that are set to be
  [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
  those are replaced by this one.
  */
  addToSet(set) {
    let copy2, placed = !1;
    for (let i = 0; i < set.length; i++) {
      let other = set[i];
      if (this.eq(other))
        return set;
      if (this.type.excludes(other.type))
        copy2 || (copy2 = set.slice(0, i));
      else {
        if (other.type.excludes(this.type))
          return set;
        !placed && other.type.rank > this.type.rank && (copy2 || (copy2 = set.slice(0, i)), copy2.push(this), placed = !0), copy2 && copy2.push(other);
      }
    }
    return copy2 || (copy2 = set.slice()), placed || copy2.push(this), copy2;
  }
  /**
  Remove this mark from the given set, returning a new set. If this
  mark is not in the set, the set itself is returned.
  */
  removeFromSet(set) {
    for (let i = 0; i < set.length; i++)
      if (this.eq(set[i]))
        return set.slice(0, i).concat(set.slice(i + 1));
    return set;
  }
  /**
  Test whether this mark is in the given set of marks.
  */
  isInSet(set) {
    for (let i = 0; i < set.length; i++)
      if (this.eq(set[i]))
        return !0;
    return !1;
  }
  /**
  Test whether this mark has the same type and attributes as
  another mark.
  */
  eq(other) {
    return this == other || this.type == other.type && compareDeep(this.attrs, other.attrs);
  }
  /**
  Convert this mark to a JSON-serializeable representation.
  */
  toJSON() {
    let obj = { type: this.type.name };
    for (let _ in this.attrs) {
      obj.attrs = this.attrs;
      break;
    }
    return obj;
  }
  /**
  Deserialize a mark from JSON.
  */
  static fromJSON(schema, json) {
    if (!json)
      throw new RangeError("Invalid input for Mark.fromJSON");
    let type = schema.marks[json.type];
    if (!type)
      throw new RangeError(`There is no mark type ${json.type} in this schema`);
    return type.create(json.attrs);
  }
  /**
  Test whether two sets of marks are identical.
  */
  static sameSet(a, b) {
    if (a == b)
      return !0;
    if (a.length != b.length)
      return !1;
    for (let i = 0; i < a.length; i++)
      if (!a[i].eq(b[i]))
        return !1;
    return !0;
  }
  /**
  Create a properly sorted mark set from null, a single mark, or an
  unsorted array of marks.
  */
  static setFrom(marks) {
    if (!marks || Array.isArray(marks) && marks.length == 0)
      return _Mark.none;
    if (marks instanceof _Mark)
      return [marks];
    let copy2 = marks.slice();
    return copy2.sort((a, b) => a.type.rank - b.type.rank), copy2;
  }
};
Mark.none = [];
var ReplaceError = class extends Error {
}, Slice = class _Slice {
  /**
  Create a slice. When specifying a non-zero open depth, you must
  make sure that there are nodes of at least that depth at the
  appropriate side of the fragment—i.e. if the fragment is an
  empty paragraph node, `openStart` and `openEnd` can't be greater
  than 1.
  
  It is not necessary for the content of open nodes to conform to
  the schema's content constraints, though it should be a valid
  start/end/middle for such a node, depending on which sides are
  open.
  */
  constructor(content, openStart, openEnd) {
    this.content = content, this.openStart = openStart, this.openEnd = openEnd;
  }
  /**
  The size this slice would add when inserted into a document.
  */
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  /**
  @internal
  */
  insertAt(pos, fragment) {
    let content = insertInto(this.content, pos + this.openStart, fragment, this.openStart + 1, this.openEnd + 1);
    return content && new _Slice(content, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(from2, to) {
    return new _Slice(removeRange(this.content, from2 + this.openStart, to + this.openStart), this.openStart, this.openEnd);
  }
  /**
  Tests whether this slice is equal to another slice.
  */
  eq(other) {
    return this.content.eq(other.content) && this.openStart == other.openStart && this.openEnd == other.openEnd;
  }
  /**
  @internal
  */
  toString() {
    return this.content + "(" + this.openStart + "," + this.openEnd + ")";
  }
  /**
  Convert a slice to a JSON-serializable representation.
  */
  toJSON() {
    if (!this.content.size)
      return null;
    let json = { content: this.content.toJSON() };
    return this.openStart > 0 && (json.openStart = this.openStart), this.openEnd > 0 && (json.openEnd = this.openEnd), json;
  }
  /**
  Deserialize a slice from its JSON representation.
  */
  static fromJSON(schema, json) {
    if (!json)
      return _Slice.empty;
    let openStart = json.openStart || 0, openEnd = json.openEnd || 0;
    if (typeof openStart != "number" || typeof openEnd != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new _Slice(Fragment.fromJSON(schema, json.content), openStart, openEnd);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(fragment, openIsolating = !0) {
    let openStart = 0, openEnd = 0;
    for (let n = fragment.firstChild; n && !n.isLeaf && (openIsolating || !n.type.spec.isolating); n = n.firstChild)
      openStart++;
    for (let n = fragment.lastChild; n && !n.isLeaf && (openIsolating || !n.type.spec.isolating); n = n.lastChild)
      openEnd++;
    return new _Slice(fragment, openStart, openEnd);
  }
};
Slice.empty = new Slice(Fragment.empty, 0, 0);
function removeRange(content, from2, to) {
  let { index, offset } = content.findIndex(from2), child = content.maybeChild(index), { index: indexTo, offset: offsetTo } = content.findIndex(to);
  if (offset == from2 || child.isText) {
    if (offsetTo != to && !content.child(indexTo).isText)
      throw new RangeError("Removing non-flat range");
    return content.cut(0, from2).append(content.cut(to));
  }
  if (index != indexTo)
    throw new RangeError("Removing non-flat range");
  return content.replaceChild(index, child.copy(removeRange(child.content, from2 - offset - 1, to - offset - 1)));
}
function insertInto(content, dist, insert, openStart, openEnd, parent) {
  let { index, offset } = content.findIndex(dist), child = content.maybeChild(index);
  if (offset == dist || child.isText)
    return parent && openStart <= 0 && openEnd <= 0 && !parent.canReplace(index, index, insert) ? null : content.cut(0, dist).append(insert).append(content.cut(dist));
  let inner = insertInto(child.content, dist - offset - 1, insert, index == 0 ? openStart - 1 : 0, index == content.childCount - 1 ? openEnd - 1 : 0, child);
  return inner && content.replaceChild(index, child.copy(inner));
}
function replace($from, $to, slice2) {
  if (slice2.openStart > $from.depth)
    throw new ReplaceError("Inserted content deeper than insertion position");
  if ($from.depth - slice2.openStart != $to.depth - slice2.openEnd)
    throw new ReplaceError("Inconsistent open depths");
  return replaceOuter($from, $to, slice2, 0);
}
function replaceOuter($from, $to, slice2, depth) {
  let index = $from.index(depth), node = $from.node(depth);
  if (index == $to.index(depth) && depth < $from.depth - slice2.openStart) {
    let inner = replaceOuter($from, $to, slice2, depth + 1);
    return node.copy(node.content.replaceChild(index, inner));
  } else if (slice2.content.size)
    if (!slice2.openStart && !slice2.openEnd && $from.depth == depth && $to.depth == depth) {
      let parent = $from.parent, content = parent.content;
      return close(parent, content.cut(0, $from.parentOffset).append(slice2.content).append(content.cut($to.parentOffset)));
    } else {
      let { start: start2, end } = prepareSliceForReplace(slice2, $from);
      return close(node, replaceThreeWay($from, start2, end, $to, depth));
    }
  else return close(node, replaceTwoWay($from, $to, depth));
}
function checkJoin(main, sub) {
  if (!sub.type.compatibleContent(main.type))
    throw new ReplaceError("Cannot join " + sub.type.name + " onto " + main.type.name);
}
function joinable($before, $after, depth) {
  let node = $before.node(depth);
  return checkJoin(node, $after.node(depth)), node;
}
function addNode(child, target) {
  let last = target.length - 1;
  last >= 0 && child.isText && child.sameMarkup(target[last]) ? target[last] = child.withText(target[last].text + child.text) : target.push(child);
}
function addRange($start, $end, depth, target) {
  let node = ($end || $start).node(depth), startIndex = 0, endIndex = $end ? $end.index(depth) : node.childCount;
  $start && (startIndex = $start.index(depth), $start.depth > depth ? startIndex++ : $start.textOffset && (addNode($start.nodeAfter, target), startIndex++));
  for (let i = startIndex; i < endIndex; i++)
    addNode(node.child(i), target);
  $end && $end.depth == depth && $end.textOffset && addNode($end.nodeBefore, target);
}
function close(node, content) {
  if (!node.type.validContent(content))
    throw new ReplaceError("Invalid content for node " + node.type.name);
  return node.copy(content);
}
function replaceThreeWay($from, $start, $end, $to, depth) {
  let openStart = $from.depth > depth && joinable($from, $start, depth + 1), openEnd = $to.depth > depth && joinable($end, $to, depth + 1), content = [];
  return addRange(null, $from, depth, content), openStart && openEnd && $start.index(depth) == $end.index(depth) ? (checkJoin(openStart, openEnd), addNode(close(openStart, replaceThreeWay($from, $start, $end, $to, depth + 1)), content)) : (openStart && addNode(close(openStart, replaceTwoWay($from, $start, depth + 1)), content), addRange($start, $end, depth, content), openEnd && addNode(close(openEnd, replaceTwoWay($end, $to, depth + 1)), content)), addRange($to, null, depth, content), new Fragment(content);
}
function replaceTwoWay($from, $to, depth) {
  let content = [];
  if (addRange(null, $from, depth, content), $from.depth > depth) {
    let type = joinable($from, $to, depth + 1);
    addNode(close(type, replaceTwoWay($from, $to, depth + 1)), content);
  }
  return addRange($to, null, depth, content), new Fragment(content);
}
function prepareSliceForReplace(slice2, $along) {
  let extra = $along.depth - slice2.openStart, node = $along.node(extra).copy(slice2.content);
  for (let i = extra - 1; i >= 0; i--)
    node = $along.node(i).copy(Fragment.from(node));
  return {
    start: node.resolveNoCache(slice2.openStart + extra),
    end: node.resolveNoCache(node.content.size - slice2.openEnd - extra)
  };
}
var ResolvedPos = class _ResolvedPos {
  /**
  @internal
  */
  constructor(pos, path, parentOffset) {
    this.pos = pos, this.path = path, this.parentOffset = parentOffset, this.depth = path.length / 3 - 1;
  }
  /**
  @internal
  */
  resolveDepth(val) {
    return val == null ? this.depth : val < 0 ? this.depth + val : val;
  }
  /**
  The parent node that the position points into. Note that even if
  a position points into a text node, that node is not considered
  the parent—text nodes are ‘flat’ in this model, and have no content.
  */
  get parent() {
    return this.node(this.depth);
  }
  /**
  The root node in which the position was resolved.
  */
  get doc() {
    return this.node(0);
  }
  /**
  The ancestor node at the given level. `p.node(p.depth)` is the
  same as `p.parent`.
  */
  node(depth) {
    return this.path[this.resolveDepth(depth) * 3];
  }
  /**
  The index into the ancestor at the given level. If this points
  at the 3rd node in the 2nd paragraph on the top level, for
  example, `p.index(0)` is 1 and `p.index(1)` is 2.
  */
  index(depth) {
    return this.path[this.resolveDepth(depth) * 3 + 1];
  }
  /**
  The index pointing after this position into the ancestor at the
  given level.
  */
  indexAfter(depth) {
    return depth = this.resolveDepth(depth), this.index(depth) + (depth == this.depth && !this.textOffset ? 0 : 1);
  }
  /**
  The (absolute) position at the start of the node at the given
  level.
  */
  start(depth) {
    return depth = this.resolveDepth(depth), depth == 0 ? 0 : this.path[depth * 3 - 1] + 1;
  }
  /**
  The (absolute) position at the end of the node at the given
  level.
  */
  end(depth) {
    return depth = this.resolveDepth(depth), this.start(depth) + this.node(depth).content.size;
  }
  /**
  The (absolute) position directly before the wrapping node at the
  given level, or, when `depth` is `this.depth + 1`, the original
  position.
  */
  before(depth) {
    if (depth = this.resolveDepth(depth), !depth)
      throw new RangeError("There is no position before the top-level node");
    return depth == this.depth + 1 ? this.pos : this.path[depth * 3 - 1];
  }
  /**
  The (absolute) position directly after the wrapping node at the
  given level, or the original position when `depth` is `this.depth + 1`.
  */
  after(depth) {
    if (depth = this.resolveDepth(depth), !depth)
      throw new RangeError("There is no position after the top-level node");
    return depth == this.depth + 1 ? this.pos : this.path[depth * 3 - 1] + this.path[depth * 3].nodeSize;
  }
  /**
  When this position points into a text node, this returns the
  distance between the position and the start of the text node.
  Will be zero for positions that point between nodes.
  */
  get textOffset() {
    return this.pos - this.path[this.path.length - 1];
  }
  /**
  Get the node directly after the position, if any. If the position
  points into a text node, only the part of that node after the
  position is returned.
  */
  get nodeAfter() {
    let parent = this.parent, index = this.index(this.depth);
    if (index == parent.childCount)
      return null;
    let dOff = this.pos - this.path[this.path.length - 1], child = parent.child(index);
    return dOff ? parent.child(index).cut(dOff) : child;
  }
  /**
  Get the node directly before the position, if any. If the
  position points into a text node, only the part of that node
  before the position is returned.
  */
  get nodeBefore() {
    let index = this.index(this.depth), dOff = this.pos - this.path[this.path.length - 1];
    return dOff ? this.parent.child(index).cut(0, dOff) : index == 0 ? null : this.parent.child(index - 1);
  }
  /**
  Get the position at the given index in the parent node at the
  given depth (which defaults to `this.depth`).
  */
  posAtIndex(index, depth) {
    depth = this.resolveDepth(depth);
    let node = this.path[depth * 3], pos = depth == 0 ? 0 : this.path[depth * 3 - 1] + 1;
    for (let i = 0; i < index; i++)
      pos += node.child(i).nodeSize;
    return pos;
  }
  /**
  Get the marks at this position, factoring in the surrounding
  marks' [`inclusive`](https://prosemirror.net/docs/ref/#model.MarkSpec.inclusive) property. If the
  position is at the start of a non-empty node, the marks of the
  node after it (if any) are returned.
  */
  marks() {
    let parent = this.parent, index = this.index();
    if (parent.content.size == 0)
      return Mark.none;
    if (this.textOffset)
      return parent.child(index).marks;
    let main = parent.maybeChild(index - 1), other = parent.maybeChild(index);
    if (!main) {
      let tmp = main;
      main = other, other = tmp;
    }
    let marks = main.marks;
    for (var i = 0; i < marks.length; i++)
      marks[i].type.spec.inclusive === !1 && (!other || !marks[i].isInSet(other.marks)) && (marks = marks[i--].removeFromSet(marks));
    return marks;
  }
  /**
  Get the marks after the current position, if any, except those
  that are non-inclusive and not present at position `$end`. This
  is mostly useful for getting the set of marks to preserve after a
  deletion. Will return `null` if this position is at the end of
  its parent node or its parent node isn't a textblock (in which
  case no marks should be preserved).
  */
  marksAcross($end) {
    let after = this.parent.maybeChild(this.index());
    if (!after || !after.isInline)
      return null;
    let marks = after.marks, next = $end.parent.maybeChild($end.index());
    for (var i = 0; i < marks.length; i++)
      marks[i].type.spec.inclusive === !1 && (!next || !marks[i].isInSet(next.marks)) && (marks = marks[i--].removeFromSet(marks));
    return marks;
  }
  /**
  The depth up to which this position and the given (non-resolved)
  position share the same parent nodes.
  */
  sharedDepth(pos) {
    for (let depth = this.depth; depth > 0; depth--)
      if (this.start(depth) <= pos && this.end(depth) >= pos)
        return depth;
    return 0;
  }
  /**
  Returns a range based on the place where this position and the
  given position diverge around block content. If both point into
  the same textblock, for example, a range around that textblock
  will be returned. If they point into different blocks, the range
  around those blocks in their shared ancestor is returned. You can
  pass in an optional predicate that will be called with a parent
  node to see if a range into that parent is acceptable.
  */
  blockRange(other = this, pred) {
    if (other.pos < this.pos)
      return other.blockRange(this);
    for (let d = this.depth - (this.parent.inlineContent || this.pos == other.pos ? 1 : 0); d >= 0; d--)
      if (other.pos <= this.end(d) && (!pred || pred(this.node(d))))
        return new NodeRange(this, other, d);
    return null;
  }
  /**
  Query whether the given position shares the same parent node.
  */
  sameParent(other) {
    return this.pos - this.parentOffset == other.pos - other.parentOffset;
  }
  /**
  Return the greater of this and the given position.
  */
  max(other) {
    return other.pos > this.pos ? other : this;
  }
  /**
  Return the smaller of this and the given position.
  */
  min(other) {
    return other.pos < this.pos ? other : this;
  }
  /**
  @internal
  */
  toString() {
    let str = "";
    for (let i = 1; i <= this.depth; i++)
      str += (str ? "/" : "") + this.node(i).type.name + "_" + this.index(i - 1);
    return str + ":" + this.parentOffset;
  }
  /**
  @internal
  */
  static resolve(doc3, pos) {
    if (!(pos >= 0 && pos <= doc3.content.size))
      throw new RangeError("Position " + pos + " out of range");
    let path = [], start2 = 0, parentOffset = pos;
    for (let node = doc3; ; ) {
      let { index, offset } = node.content.findIndex(parentOffset), rem = parentOffset - offset;
      if (path.push(node, index, start2 + offset), !rem || (node = node.child(index), node.isText))
        break;
      parentOffset = rem - 1, start2 += offset + 1;
    }
    return new _ResolvedPos(pos, path, parentOffset);
  }
  /**
  @internal
  */
  static resolveCached(doc3, pos) {
    let cache = resolveCache.get(doc3);
    if (cache)
      for (let i = 0; i < cache.elts.length; i++) {
        let elt = cache.elts[i];
        if (elt.pos == pos)
          return elt;
      }
    else
      resolveCache.set(doc3, cache = new ResolveCache());
    let result = cache.elts[cache.i] = _ResolvedPos.resolve(doc3, pos);
    return cache.i = (cache.i + 1) % resolveCacheSize, result;
  }
}, ResolveCache = class {
  constructor() {
    this.elts = [], this.i = 0;
  }
}, resolveCacheSize = 12, resolveCache = /* @__PURE__ */ new WeakMap(), NodeRange = class {
  /**
  Construct a node range. `$from` and `$to` should point into the
  same node until at least the given `depth`, since a node range
  denotes an adjacent set of nodes in a single parent node.
  */
  constructor($from, $to, depth) {
    this.$from = $from, this.$to = $to, this.depth = depth;
  }
  /**
  The position at the start of the range.
  */
  get start() {
    return this.$from.before(this.depth + 1);
  }
  /**
  The position at the end of the range.
  */
  get end() {
    return this.$to.after(this.depth + 1);
  }
  /**
  The parent node that the range points into.
  */
  get parent() {
    return this.$from.node(this.depth);
  }
  /**
  The start index of the range in the parent node.
  */
  get startIndex() {
    return this.$from.index(this.depth);
  }
  /**
  The end index of the range in the parent node.
  */
  get endIndex() {
    return this.$to.indexAfter(this.depth);
  }
}, emptyAttrs = /* @__PURE__ */ Object.create(null), Node = class _Node {
  /**
  @internal
  */
  constructor(type, attrs, content, marks = Mark.none) {
    this.type = type, this.attrs = attrs, this.marks = marks, this.content = content || Fragment.empty;
  }
  /**
  The array of this node's child nodes.
  */
  get children() {
    return this.content.content;
  }
  /**
  The size of this node, as defined by the integer-based [indexing
  scheme](https://prosemirror.net/docs/guide/#doc.indexing). For text nodes, this is the
  amount of characters. For other leaf nodes, it is one. For
  non-leaf nodes, it is the size of the content plus two (the
  start and end token).
  */
  get nodeSize() {
    return this.isLeaf ? 1 : 2 + this.content.size;
  }
  /**
  The number of children that the node has.
  */
  get childCount() {
    return this.content.childCount;
  }
  /**
  Get the child node at the given index. Raises an error when the
  index is out of range.
  */
  child(index) {
    return this.content.child(index);
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(index) {
    return this.content.maybeChild(index);
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(f) {
    this.content.forEach(f);
  }
  /**
  Invoke a callback for all descendant nodes recursively overlapping
  the given two positions that are relative to start of this
  node's content. This includes all ancestors of the nodes
  containing the two positions. The callback is invoked with the
  node, its position relative to the original node (method receiver),
  its parent node, and its child index. When the callback returns
  false for a given node, that node's children will not be
  recursed over. The last parameter can be used to specify a
  starting position to count from.
  */
  nodesBetween(from2, to, f, startPos = 0) {
    this.content.nodesBetween(from2, to, f, startPos, this);
  }
  /**
  Call the given callback for every descendant node. Doesn't
  descend into a node when the callback returns `false`.
  */
  descendants(f) {
    this.nodesBetween(0, this.content.size, f);
  }
  /**
  Concatenates all the text nodes found in this fragment and its
  children.
  */
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  /**
  Get all text between positions `from` and `to`. When
  `blockSeparator` is given, it will be inserted to separate text
  from different block nodes. If `leafText` is given, it'll be
  inserted for every non-text leaf node encountered, otherwise
  [`leafText`](https://prosemirror.net/docs/ref/#model.NodeSpec.leafText) will be used.
  */
  textBetween(from2, to, blockSeparator, leafText) {
    return this.content.textBetween(from2, to, blockSeparator, leafText);
  }
  /**
  Returns this node's first child, or `null` if there are no
  children.
  */
  get firstChild() {
    return this.content.firstChild;
  }
  /**
  Returns this node's last child, or `null` if there are no
  children.
  */
  get lastChild() {
    return this.content.lastChild;
  }
  /**
  Test whether two nodes represent the same piece of document.
  */
  eq(other) {
    return this == other || this.sameMarkup(other) && this.content.eq(other.content);
  }
  /**
  Compare the markup (type, attributes, and marks) of this node to
  those of another. Returns `true` if both have the same markup.
  */
  sameMarkup(other) {
    return this.hasMarkup(other.type, other.attrs, other.marks);
  }
  /**
  Check whether this node's markup correspond to the given type,
  attributes, and marks.
  */
  hasMarkup(type, attrs, marks) {
    return this.type == type && compareDeep(this.attrs, attrs || type.defaultAttrs || emptyAttrs) && Mark.sameSet(this.marks, marks || Mark.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(content = null) {
    return content == this.content ? this : new _Node(this.type, this.attrs, content, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(marks) {
    return marks == this.marks ? this : new _Node(this.type, this.attrs, this.content, marks);
  }
  /**
  Create a copy of this node with only the content between the
  given positions. If `to` is not given, it defaults to the end of
  the node.
  */
  cut(from2, to = this.content.size) {
    return from2 == 0 && to == this.content.size ? this : this.copy(this.content.cut(from2, to));
  }
  /**
  Cut out the part of the document between the given positions, and
  return it as a `Slice` object.
  */
  slice(from2, to = this.content.size, includeParents = !1) {
    if (from2 == to)
      return Slice.empty;
    let $from = this.resolve(from2), $to = this.resolve(to), depth = includeParents ? 0 : $from.sharedDepth(to), start2 = $from.start(depth), content = $from.node(depth).content.cut($from.pos - start2, $to.pos - start2);
    return new Slice(content, $from.depth - depth, $to.depth - depth);
  }
  /**
  Replace the part of the document between the given positions with
  the given slice. The slice must 'fit', meaning its open sides
  must be able to connect to the surrounding content, and its
  content nodes must be valid children for the node they are placed
  into. If any of this is violated, an error of type
  [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
  */
  replace(from2, to, slice2) {
    return replace(this.resolve(from2), this.resolve(to), slice2);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(pos) {
    for (let node = this; ; ) {
      let { index, offset } = node.content.findIndex(pos);
      if (node = node.maybeChild(index), !node)
        return null;
      if (offset == pos || node.isText)
        return node;
      pos -= offset + 1;
    }
  }
  /**
  Find the (direct) child node after the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childAfter(pos) {
    let { index, offset } = this.content.findIndex(pos);
    return { node: this.content.maybeChild(index), index, offset };
  }
  /**
  Find the (direct) child node before the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childBefore(pos) {
    if (pos == 0)
      return { node: null, index: 0, offset: 0 };
    let { index, offset } = this.content.findIndex(pos);
    if (offset < pos)
      return { node: this.content.child(index), index, offset };
    let node = this.content.child(index - 1);
    return { node, index: index - 1, offset: offset - node.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(pos) {
    return ResolvedPos.resolveCached(this, pos);
  }
  /**
  @internal
  */
  resolveNoCache(pos) {
    return ResolvedPos.resolve(this, pos);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(from2, to, type) {
    let found2 = !1;
    return to > from2 && this.nodesBetween(from2, to, (node) => (type.isInSet(node.marks) && (found2 = !0), !found2)), found2;
  }
  /**
  True when this is a block (non-inline node)
  */
  get isBlock() {
    return this.type.isBlock;
  }
  /**
  True when this is a textblock node, a block node with inline
  content.
  */
  get isTextblock() {
    return this.type.isTextblock;
  }
  /**
  True when this node allows inline content.
  */
  get inlineContent() {
    return this.type.inlineContent;
  }
  /**
  True when this is an inline node (a text node or a node that can
  appear among text).
  */
  get isInline() {
    return this.type.isInline;
  }
  /**
  True when this is a text node.
  */
  get isText() {
    return this.type.isText;
  }
  /**
  True when this is a leaf node.
  */
  get isLeaf() {
    return this.type.isLeaf;
  }
  /**
  True when this is an atom, i.e. when it does not have directly
  editable content. This is usually the same as `isLeaf`, but can
  be configured with the [`atom` property](https://prosemirror.net/docs/ref/#model.NodeSpec.atom)
  on a node's spec (typically used when the node is displayed as
  an uneditable [node view](https://prosemirror.net/docs/ref/#view.NodeView)).
  */
  get isAtom() {
    return this.type.isAtom;
  }
  /**
  Return a string representation of this node for debugging
  purposes.
  */
  toString() {
    if (this.type.spec.toDebugString)
      return this.type.spec.toDebugString(this);
    let name = this.type.name;
    return this.content.size && (name += "(" + this.content.toStringInner() + ")"), wrapMarks(this.marks, name);
  }
  /**
  Get the content match in this node at the given index.
  */
  contentMatchAt(index) {
    let match = this.type.contentMatch.matchFragment(this.content, 0, index);
    if (!match)
      throw new Error("Called contentMatchAt on a node with invalid content");
    return match;
  }
  /**
  Test whether replacing the range between `from` and `to` (by
  child index) with the given replacement fragment (which defaults
  to the empty fragment) would leave the node's content valid. You
  can optionally pass `start` and `end` indices into the
  replacement fragment.
  */
  canReplace(from2, to, replacement = Fragment.empty, start2 = 0, end = replacement.childCount) {
    let one = this.contentMatchAt(from2).matchFragment(replacement, start2, end), two = one && one.matchFragment(this.content, to);
    if (!two || !two.validEnd)
      return !1;
    for (let i = start2; i < end; i++)
      if (!this.type.allowsMarks(replacement.child(i).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(from2, to, type, marks) {
    if (marks && !this.type.allowsMarks(marks))
      return !1;
    let start2 = this.contentMatchAt(from2).matchType(type), end = start2 && start2.matchFragment(this.content, to);
    return end ? end.validEnd : !1;
  }
  /**
  Test whether the given node's content could be appended to this
  node. If that node is empty, this will only return true if there
  is at least one node type that can appear in both nodes (to avoid
  merging completely incompatible nodes).
  */
  canAppend(other) {
    return other.content.size ? this.canReplace(this.childCount, this.childCount, other.content) : this.type.compatibleContent(other.type);
  }
  /**
  Check whether this node and its descendants conform to the
  schema, and raise an exception when they do not.
  */
  check() {
    this.type.checkContent(this.content), checkAttrs(this.type.attrs, this.attrs, "node", this.type.name);
    let copy2 = Mark.none;
    for (let i = 0; i < this.marks.length; i++) {
      let mark = this.marks[i];
      checkAttrs(mark.type.attrs, mark.attrs, "mark", mark.type.name), copy2 = mark.addToSet(copy2);
    }
    if (!Mark.sameSet(copy2, this.marks))
      throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((m) => m.type.name)}`);
    this.content.forEach((node) => node.check());
  }
  /**
  Return a JSON-serializeable representation of this node.
  */
  toJSON() {
    let obj = { type: this.type.name };
    for (let _ in this.attrs) {
      obj.attrs = this.attrs;
      break;
    }
    return this.content.size && (obj.content = this.content.toJSON()), this.marks.length && (obj.marks = this.marks.map((n) => n.toJSON())), obj;
  }
  /**
  Deserialize a node from its JSON representation.
  */
  static fromJSON(schema, json) {
    if (!json)
      throw new RangeError("Invalid input for Node.fromJSON");
    let marks;
    if (json.marks) {
      if (!Array.isArray(json.marks))
        throw new RangeError("Invalid mark data for Node.fromJSON");
      marks = json.marks.map(schema.markFromJSON);
    }
    if (json.type == "text") {
      if (typeof json.text != "string")
        throw new RangeError("Invalid text node in JSON");
      return schema.text(json.text, marks);
    }
    let content = Fragment.fromJSON(schema, json.content);
    return schema.nodeType(json.type).create(json.attrs, content, marks);
  }
};
Node.prototype.text = void 0;
var v8InternHack = (() => {
  let { stack } = new Error("/");
  if (!stack || !/\n\s*at\s/.test(stack))
    return (s) => s;
  let obj = /* @__PURE__ */ Object.create(null);
  return (s) => (obj[s], s);
})(), TextNode = class _TextNode extends Node {
  /**
  @internal
  */
  constructor(type, attrs, content, marks) {
    if (super(type, attrs, null, marks), !content)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = content;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : wrapMarks(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(from2, to) {
    return v8InternHack(this.text.slice(from2, to));
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(marks) {
    return marks == this.marks ? this : new _TextNode(this.type, this.attrs, this.text, marks);
  }
  withText(text2) {
    return text2 == this.text ? this : new _TextNode(this.type, this.attrs, text2, this.marks);
  }
  cut(from2 = 0, to = this.text.length) {
    return from2 == 0 && to == this.text.length ? this : this.withText(v8InternHack(this.text.slice(from2, to)));
  }
  eq(other) {
    return this.sameMarkup(other) && this.text == other.text;
  }
  toJSON() {
    let base2 = super.toJSON();
    return base2.text = this.text, base2;
  }
};
function wrapMarks(marks, str) {
  for (let i = marks.length - 1; i >= 0; i--)
    str = marks[i].type.name + "(" + str + ")";
  return str;
}
function checkAttrs(attrs, values, type, name) {
  for (let attr in values)
    if (!(attr in attrs))
      throw new RangeError(`Unsupported attribute ${attr} for ${type} of type ${name}`);
  for (let attr in attrs)
    attrs[attr].validate && attrs[attr].validate(values[attr]);
}
var ContentMatch = class _ContentMatch {
  /**
  @internal
  */
  constructor(validEnd) {
    this.validEnd = validEnd, this.next = [], this.wrapCache = [];
  }
  /**
  @internal
  */
  static parse(string, nodeTypes) {
    let stream = new TokenStream(string, nodeTypes);
    if (stream.next == null)
      return _ContentMatch.empty;
    let expr = parseExpr(stream);
    stream.next && stream.err("Unexpected trailing text");
    let match = dfa(nfa(expr));
    return checkForDeadEnds(match, stream), match;
  }
  /**
  Match a node type, returning a match after that node if
  successful.
  */
  matchType(type) {
    for (let i = 0; i < this.next.length; i++)
      if (this.next[i].type == type)
        return this.next[i].next;
    return null;
  }
  /**
  Try to match a fragment. Returns the resulting match when
  successful.
  */
  matchFragment(frag, start2 = 0, end = frag.childCount) {
    let cur = this;
    for (let i = start2; cur && i < end; i++)
      cur = cur.matchType(frag.child(i).type);
    return cur;
  }
  /**
  @internal
  */
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  /**
  Get the first matching node type at this match position that can
  be generated.
  */
  get defaultType() {
    for (let i = 0; i < this.next.length; i++) {
      let { type } = this.next[i];
      if (!(type.isText || type.hasRequiredAttrs()))
        return type;
    }
    return null;
  }
  /**
  @internal
  */
  compatible(other) {
    for (let i = 0; i < this.next.length; i++)
      for (let j2 = 0; j2 < other.next.length; j2++)
        if (this.next[i].type == other.next[j2].type)
          return !0;
    return !1;
  }
  /**
  Try to match the given fragment, and if that fails, see if it can
  be made to match by inserting nodes in front of it. When
  successful, return a fragment of inserted nodes (which may be
  empty if nothing had to be inserted). When `toEnd` is true, only
  return a fragment if the resulting match goes to the end of the
  content expression.
  */
  fillBefore(after, toEnd = !1, startIndex = 0) {
    let seen = [this];
    function search(match, types) {
      let finished2 = match.matchFragment(after, startIndex);
      if (finished2 && (!toEnd || finished2.validEnd))
        return Fragment.from(types.map((tp) => tp.createAndFill()));
      for (let i = 0; i < match.next.length; i++) {
        let { type, next } = match.next[i];
        if (!(type.isText || type.hasRequiredAttrs()) && seen.indexOf(next) == -1) {
          seen.push(next);
          let found2 = search(next, types.concat(type));
          if (found2)
            return found2;
        }
      }
      return null;
    }
    return search(this, []);
  }
  /**
  Find a set of wrapping node types that would allow a node of the
  given type to appear at this position. The result may be empty
  (when it fits directly) and will be null when no such wrapping
  exists.
  */
  findWrapping(target) {
    for (let i = 0; i < this.wrapCache.length; i += 2)
      if (this.wrapCache[i] == target)
        return this.wrapCache[i + 1];
    let computed = this.computeWrapping(target);
    return this.wrapCache.push(target, computed), computed;
  }
  /**
  @internal
  */
  computeWrapping(target) {
    let seen = /* @__PURE__ */ Object.create(null), active = [{ match: this, type: null, via: null }];
    for (; active.length; ) {
      let current = active.shift(), match = current.match;
      if (match.matchType(target)) {
        let result = [];
        for (let obj = current; obj.type; obj = obj.via)
          result.push(obj.type);
        return result.reverse();
      }
      for (let i = 0; i < match.next.length; i++) {
        let { type, next } = match.next[i];
        !type.isLeaf && !type.hasRequiredAttrs() && !(type.name in seen) && (!current.type || next.validEnd) && (active.push({ match: type.contentMatch, type, via: current }), seen[type.name] = !0);
      }
    }
    return null;
  }
  /**
  The number of outgoing edges this node has in the finite
  automaton that describes the content expression.
  */
  get edgeCount() {
    return this.next.length;
  }
  /**
  Get the _n_​th outgoing edge from this node in the finite
  automaton that describes the content expression.
  */
  edge(n) {
    if (n >= this.next.length)
      throw new RangeError(`There's no ${n}th edge in this content match`);
    return this.next[n];
  }
  /**
  @internal
  */
  toString() {
    let seen = [];
    function scan(m) {
      seen.push(m);
      for (let i = 0; i < m.next.length; i++)
        seen.indexOf(m.next[i].next) == -1 && scan(m.next[i].next);
    }
    return scan(this), seen.map((m, i) => {
      let out = i + (m.validEnd ? "*" : " ") + " ";
      for (let i2 = 0; i2 < m.next.length; i2++)
        out += (i2 ? ", " : "") + m.next[i2].type.name + "->" + seen.indexOf(m.next[i2].next);
      return out;
    }).join(`
`);
  }
};
ContentMatch.empty = new ContentMatch(!0);
var TokenStream = class {
  constructor(string, nodeTypes) {
    this.string = string, this.nodeTypes = nodeTypes, this.inline = null, this.pos = 0, this.tokens = string.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(tok) {
    return this.next == tok && (this.pos++ || !0);
  }
  err(str) {
    throw new SyntaxError(str + " (in content expression '" + this.string + "')");
  }
};
function parseExpr(stream) {
  let exprs = [];
  do
    exprs.push(parseExprSeq(stream));
  while (stream.eat("|"));
  return exprs.length == 1 ? exprs[0] : { type: "choice", exprs };
}
function parseExprSeq(stream) {
  let exprs = [];
  do
    exprs.push(parseExprSubscript(stream));
  while (stream.next && stream.next != ")" && stream.next != "|");
  return exprs.length == 1 ? exprs[0] : { type: "seq", exprs };
}
function parseExprSubscript(stream) {
  let expr = parseExprAtom(stream);
  for (; ; )
    if (stream.eat("+"))
      expr = { type: "plus", expr };
    else if (stream.eat("*"))
      expr = { type: "star", expr };
    else if (stream.eat("?"))
      expr = { type: "opt", expr };
    else if (stream.eat("{"))
      expr = parseExprRange(stream, expr);
    else
      break;
  return expr;
}
function parseNum(stream) {
  /\D/.test(stream.next) && stream.err("Expected number, got '" + stream.next + "'");
  let result = Number(stream.next);
  return stream.pos++, result;
}
function parseExprRange(stream, expr) {
  let min = parseNum(stream), max = min;
  return stream.eat(",") && (stream.next != "}" ? max = parseNum(stream) : max = -1), stream.eat("}") || stream.err("Unclosed braced range"), { type: "range", min, max, expr };
}
function resolveName(stream, name) {
  let types = stream.nodeTypes, type = types[name];
  if (type)
    return [type];
  let result = [];
  for (let typeName in types) {
    let type2 = types[typeName];
    type2.isInGroup(name) && result.push(type2);
  }
  return result.length == 0 && stream.err("No node type or group '" + name + "' found"), result;
}
function parseExprAtom(stream) {
  if (stream.eat("(")) {
    let expr = parseExpr(stream);
    return stream.eat(")") || stream.err("Missing closing paren"), expr;
  } else if (/\W/.test(stream.next))
    stream.err("Unexpected token '" + stream.next + "'");
  else {
    let exprs = resolveName(stream, stream.next).map((type) => (stream.inline == null ? stream.inline = type.isInline : stream.inline != type.isInline && stream.err("Mixing inline and block content"), { type: "name", value: type }));
    return stream.pos++, exprs.length == 1 ? exprs[0] : { type: "choice", exprs };
  }
}
function nfa(expr) {
  let nfa2 = [[]];
  return connect(compile(expr, 0), node()), nfa2;
  function node() {
    return nfa2.push([]) - 1;
  }
  function edge(from2, to, term) {
    let edge2 = { term, to };
    return nfa2[from2].push(edge2), edge2;
  }
  function connect(edges, to) {
    edges.forEach((edge2) => edge2.to = to);
  }
  function compile(expr2, from2) {
    if (expr2.type == "choice")
      return expr2.exprs.reduce((out, expr3) => out.concat(compile(expr3, from2)), []);
    if (expr2.type == "seq")
      for (let i = 0; ; i++) {
        let next = compile(expr2.exprs[i], from2);
        if (i == expr2.exprs.length - 1)
          return next;
        connect(next, from2 = node());
      }
    else if (expr2.type == "star") {
      let loop = node();
      return edge(from2, loop), connect(compile(expr2.expr, loop), loop), [edge(loop)];
    } else if (expr2.type == "plus") {
      let loop = node();
      return connect(compile(expr2.expr, from2), loop), connect(compile(expr2.expr, loop), loop), [edge(loop)];
    } else {
      if (expr2.type == "opt")
        return [edge(from2)].concat(compile(expr2.expr, from2));
      if (expr2.type == "range") {
        let cur = from2;
        for (let i = 0; i < expr2.min; i++) {
          let next = node();
          connect(compile(expr2.expr, cur), next), cur = next;
        }
        if (expr2.max == -1)
          connect(compile(expr2.expr, cur), cur);
        else
          for (let i = expr2.min; i < expr2.max; i++) {
            let next = node();
            edge(cur, next), connect(compile(expr2.expr, cur), next), cur = next;
          }
        return [edge(cur)];
      } else {
        if (expr2.type == "name")
          return [edge(from2, void 0, expr2.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function cmp(a, b) {
  return b - a;
}
function nullFrom(nfa2, node) {
  let result = [];
  return scan(node), result.sort(cmp);
  function scan(node2) {
    let edges = nfa2[node2];
    if (edges.length == 1 && !edges[0].term)
      return scan(edges[0].to);
    result.push(node2);
    for (let i = 0; i < edges.length; i++) {
      let { term, to } = edges[i];
      !term && result.indexOf(to) == -1 && scan(to);
    }
  }
}
function dfa(nfa2) {
  let labeled = /* @__PURE__ */ Object.create(null);
  return explore(nullFrom(nfa2, 0));
  function explore(states) {
    let out = [];
    states.forEach((node) => {
      nfa2[node].forEach(({ term, to }) => {
        if (!term)
          return;
        let set;
        for (let i = 0; i < out.length; i++)
          out[i][0] == term && (set = out[i][1]);
        nullFrom(nfa2, to).forEach((node2) => {
          set || out.push([term, set = []]), set.indexOf(node2) == -1 && set.push(node2);
        });
      });
    });
    let state = labeled[states.join(",")] = new ContentMatch(states.indexOf(nfa2.length - 1) > -1);
    for (let i = 0; i < out.length; i++) {
      let states2 = out[i][1].sort(cmp);
      state.next.push({ type: out[i][0], next: labeled[states2.join(",")] || explore(states2) });
    }
    return state;
  }
}
function checkForDeadEnds(match, stream) {
  for (let i = 0, work = [match]; i < work.length; i++) {
    let state = work[i], dead = !state.validEnd, nodes = [];
    for (let j2 = 0; j2 < state.next.length; j2++) {
      let { type, next } = state.next[j2];
      nodes.push(type.name), dead && !(type.isText || type.hasRequiredAttrs()) && (dead = !1), work.indexOf(next) == -1 && work.push(next);
    }
    dead && stream.err("Only non-generatable nodes (" + nodes.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function defaultAttrs(attrs) {
  let defaults2 = /* @__PURE__ */ Object.create(null);
  for (let attrName in attrs) {
    let attr = attrs[attrName];
    if (!attr.hasDefault)
      return null;
    defaults2[attrName] = attr.default;
  }
  return defaults2;
}
function computeAttrs(attrs, value) {
  let built = /* @__PURE__ */ Object.create(null);
  for (let name in attrs) {
    let attr = attrs[name], given = value && value[name];
    if (given === void 0)
      if (attr.hasDefault)
        given = attr.default;
      else
        throw new RangeError("No value supplied for attribute " + name);
    else attr.validate && attr.validate(given);
    built[name] = given;
  }
  return built;
}
function initAttrs(typeName, attrs) {
  let result = /* @__PURE__ */ Object.create(null);
  if (attrs)
    for (let name in attrs)
      result[name] = new Attribute(typeName, name, attrs[name]);
  return result;
}
var NodeType = class _NodeType {
  /**
  @internal
  */
  constructor(name, schema, spec) {
    this.name = name, this.schema = schema, this.spec = spec, this.markSet = null, this.groups = spec.group ? spec.group.split(" ") : [], this.attrs = initAttrs(name, spec.attrs), this.defaultAttrs = defaultAttrs(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(spec.inline || name == "text"), this.isText = name == "text";
  }
  /**
  True if this is an inline type.
  */
  get isInline() {
    return !this.isBlock;
  }
  /**
  True if this is a textblock type, a block that contains inline
  content.
  */
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  /**
  True for node types that allow no content.
  */
  get isLeaf() {
    return this.contentMatch == ContentMatch.empty;
  }
  /**
  True when this node is an atom, i.e. when it does not have
  directly editable content.
  */
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  /**
  Return true when this node type is part of the given
  [group](https://prosemirror.net/docs/ref/#model.NodeSpec.group).
  */
  isInGroup(group) {
    return this.groups.indexOf(group) > -1;
  }
  /**
  The node type's [whitespace](https://prosemirror.net/docs/ref/#model.NodeSpec.whitespace) option.
  */
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  /**
  Tells you whether this node type has any required attributes.
  */
  hasRequiredAttrs() {
    for (let n in this.attrs)
      if (this.attrs[n].isRequired)
        return !0;
    return !1;
  }
  /**
  Indicates whether this node allows some of the same content as
  the given node type.
  */
  compatibleContent(other) {
    return this == other || this.contentMatch.compatible(other.contentMatch);
  }
  /**
  @internal
  */
  computeAttrs(attrs) {
    return !attrs && this.defaultAttrs ? this.defaultAttrs : computeAttrs(this.attrs, attrs);
  }
  /**
  Create a `Node` of this type. The given attributes are
  checked and defaulted (you can pass `null` to use the type's
  defaults entirely, if no required attributes exist). `content`
  may be a `Fragment`, a node, an array of nodes, or
  `null`. Similarly `marks` may be `null` to default to the empty
  set of marks.
  */
  create(attrs = null, content, marks) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new Node(this, this.computeAttrs(attrs), Fragment.from(content), Mark.setFrom(marks));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(attrs = null, content, marks) {
    return content = Fragment.from(content), this.checkContent(content), new Node(this, this.computeAttrs(attrs), content, Mark.setFrom(marks));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
  necessary to add nodes to the start or end of the given fragment
  to make it fit the node. If no fitting wrapping can be found,
  return null. Note that, due to the fact that required nodes can
  always be created, this will always succeed if you pass null or
  `Fragment.empty` as content.
  */
  createAndFill(attrs = null, content, marks) {
    if (attrs = this.computeAttrs(attrs), content = Fragment.from(content), content.size) {
      let before = this.contentMatch.fillBefore(content);
      if (!before)
        return null;
      content = before.append(content);
    }
    let matched = this.contentMatch.matchFragment(content), after = matched && matched.fillBefore(Fragment.empty, !0);
    return after ? new Node(this, attrs, content.append(after), Mark.setFrom(marks)) : null;
  }
  /**
  Returns true if the given fragment is valid content for this node
  type.
  */
  validContent(content) {
    let result = this.contentMatch.matchFragment(content);
    if (!result || !result.validEnd)
      return !1;
    for (let i = 0; i < content.childCount; i++)
      if (!this.allowsMarks(content.child(i).marks))
        return !1;
    return !0;
  }
  /**
  Throws a RangeError if the given fragment is not valid content for this
  node type.
  @internal
  */
  checkContent(content) {
    if (!this.validContent(content))
      throw new RangeError(`Invalid content for node ${this.name}: ${content.toString().slice(0, 50)}`);
  }
  /**
  @internal no longer useful, but called by old prosemirror-view versions
  */
  checkAttrs(attrs) {
  }
  /**
  Check whether the given mark type is allowed in this node.
  */
  allowsMarkType(markType) {
    return this.markSet == null || this.markSet.indexOf(markType) > -1;
  }
  /**
  Test whether the given set of marks are allowed in this node.
  */
  allowsMarks(marks) {
    if (this.markSet == null)
      return !0;
    for (let i = 0; i < marks.length; i++)
      if (!this.allowsMarkType(marks[i].type))
        return !1;
    return !0;
  }
  /**
  Removes the marks that are not allowed in this node from the given set.
  */
  allowedMarks(marks) {
    if (this.markSet == null)
      return marks;
    let copy2;
    for (let i = 0; i < marks.length; i++)
      this.allowsMarkType(marks[i].type) ? copy2 && copy2.push(marks[i]) : copy2 || (copy2 = marks.slice(0, i));
    return copy2 ? copy2.length ? copy2 : Mark.none : marks;
  }
  /**
  @internal
  */
  static compile(nodes, schema) {
    let result = /* @__PURE__ */ Object.create(null);
    nodes.forEach((name, spec) => result[name] = new _NodeType(name, schema, spec));
    let topType = schema.spec.topNode || "doc";
    if (!result[topType])
      throw new RangeError("Schema is missing its top node type ('" + topType + "')");
    if (!result.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let _ in result.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return result;
  }
};
function validateType(typeName, attrName, type) {
  let types = type.split("|");
  return (value) => {
    let name = value === null ? "null" : typeof value;
    if (types.indexOf(name) < 0)
      throw new RangeError(`Expected value of type ${types} for attribute ${attrName} on type ${typeName}, got ${name}`);
  };
}
var Attribute = class {
  constructor(typeName, attrName, options) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(options, "default"), this.default = options.default, this.validate = typeof options.validate == "string" ? validateType(typeName, attrName, options.validate) : options.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}, MarkType = class _MarkType {
  /**
  @internal
  */
  constructor(name, rank, schema, spec) {
    this.name = name, this.rank = rank, this.schema = schema, this.spec = spec, this.attrs = initAttrs(name, spec.attrs), this.excluded = null;
    let defaults2 = defaultAttrs(this.attrs);
    this.instance = defaults2 ? new Mark(this, defaults2) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(attrs = null) {
    return !attrs && this.instance ? this.instance : new Mark(this, computeAttrs(this.attrs, attrs));
  }
  /**
  @internal
  */
  static compile(marks, schema) {
    let result = /* @__PURE__ */ Object.create(null), rank = 0;
    return marks.forEach((name, spec) => result[name] = new _MarkType(name, rank++, schema, spec)), result;
  }
  /**
  When there is a mark of this type in the given set, a new set
  without it is returned. Otherwise, the input set is returned.
  */
  removeFromSet(set) {
    for (var i = 0; i < set.length; i++)
      set[i].type == this && (set = set.slice(0, i).concat(set.slice(i + 1)), i--);
    return set;
  }
  /**
  Tests whether there is a mark of this type in the given set.
  */
  isInSet(set) {
    for (let i = 0; i < set.length; i++)
      if (set[i].type == this)
        return set[i];
  }
  /**
  Queries whether a given mark type is
  [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
  */
  excludes(other) {
    return this.excluded.indexOf(other) > -1;
  }
}, Schema = class {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(spec) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let instanceSpec = this.spec = {};
    for (let prop in spec)
      instanceSpec[prop] = spec[prop];
    instanceSpec.nodes = dist_default.from(spec.nodes), instanceSpec.marks = dist_default.from(spec.marks || {}), this.nodes = NodeType.compile(this.spec.nodes, this), this.marks = MarkType.compile(this.spec.marks, this);
    let contentExprCache = /* @__PURE__ */ Object.create(null);
    for (let prop in this.nodes) {
      if (prop in this.marks)
        throw new RangeError(prop + " can not be both a node and a mark");
      let type = this.nodes[prop], contentExpr = type.spec.content || "", markExpr = type.spec.marks;
      if (type.contentMatch = contentExprCache[contentExpr] || (contentExprCache[contentExpr] = ContentMatch.parse(contentExpr, this.nodes)), type.inlineContent = type.contentMatch.inlineContent, type.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!type.isInline || !type.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = type;
      }
      type.markSet = markExpr == "_" ? null : markExpr ? gatherMarks(this, markExpr.split(" ")) : markExpr == "" || !type.inlineContent ? [] : null;
    }
    for (let prop in this.marks) {
      let type = this.marks[prop], excl = type.spec.excludes;
      type.excluded = excl == null ? [type] : excl == "" ? [] : gatherMarks(this, excl.split(" "));
    }
    this.nodeFromJSON = (json) => Node.fromJSON(this, json), this.markFromJSON = (json) => Mark.fromJSON(this, json), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(type, attrs = null, content, marks) {
    if (typeof type == "string")
      type = this.nodeType(type);
    else if (type instanceof NodeType) {
      if (type.schema != this)
        throw new RangeError("Node type from different schema used (" + type.name + ")");
    } else throw new RangeError("Invalid node type: " + type);
    return type.createChecked(attrs, content, marks);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(text2, marks) {
    let type = this.nodes.text;
    return new TextNode(type, type.defaultAttrs, text2, Mark.setFrom(marks));
  }
  /**
  Create a mark with the given type and attributes.
  */
  mark(type, attrs) {
    return typeof type == "string" && (type = this.marks[type]), type.create(attrs);
  }
  /**
  @internal
  */
  nodeType(name) {
    let found2 = this.nodes[name];
    if (!found2)
      throw new RangeError("Unknown node type: " + name);
    return found2;
  }
};
function gatherMarks(schema, marks) {
  let found2 = [];
  for (let i = 0; i < marks.length; i++) {
    let name = marks[i], mark = schema.marks[name], ok = mark;
    if (mark)
      found2.push(mark);
    else
      for (let prop in schema.marks) {
        let mark2 = schema.marks[prop];
        (name == "_" || mark2.spec.group && mark2.spec.group.split(" ").indexOf(name) > -1) && found2.push(ok = mark2);
      }
    if (!ok)
      throw new SyntaxError("Unknown mark type: '" + marks[i] + "'");
  }
  return found2;
}
function isTagRule(rule) {
  return rule.tag != null;
}
function isStyleRule(rule) {
  return rule.style != null;
}
var DOMParser = class _DOMParser {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(schema, rules) {
    this.schema = schema, this.rules = rules, this.tags = [], this.styles = [];
    let matchedStyles = this.matchedStyles = [];
    rules.forEach((rule) => {
      if (isTagRule(rule))
        this.tags.push(rule);
      else if (isStyleRule(rule)) {
        let prop = /[^=]*/.exec(rule.style)[0];
        matchedStyles.indexOf(prop) < 0 && matchedStyles.push(prop), this.styles.push(rule);
      }
    }), this.normalizeLists = !this.tags.some((r) => {
      if (!/^(ul|ol)\b/.test(r.tag) || !r.node)
        return !1;
      let node = schema.nodes[r.node];
      return node.contentMatch.matchType(node);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(dom, options = {}) {
    let context = new ParseContext(this, options, !1);
    return context.addAll(dom, Mark.none, options.from, options.to), context.finish();
  }
  /**
  Parses the content of the given DOM node, like
  [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
  options. But unlike that method, which produces a whole node,
  this one returns a slice that is open at the sides, meaning that
  the schema constraints aren't applied to the start of nodes to
  the left of the input and the end of nodes at the end.
  */
  parseSlice(dom, options = {}) {
    let context = new ParseContext(this, options, !0);
    return context.addAll(dom, Mark.none, options.from, options.to), Slice.maxOpen(context.finish());
  }
  /**
  @internal
  */
  matchTag(dom, context, after) {
    for (let i = after ? this.tags.indexOf(after) + 1 : 0; i < this.tags.length; i++) {
      let rule = this.tags[i];
      if (matches(dom, rule.tag) && (rule.namespace === void 0 || dom.namespaceURI == rule.namespace) && (!rule.context || context.matchesContext(rule.context))) {
        if (rule.getAttrs) {
          let result = rule.getAttrs(dom);
          if (result === !1)
            continue;
          rule.attrs = result || void 0;
        }
        return rule;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(prop, value, context, after) {
    for (let i = after ? this.styles.indexOf(after) + 1 : 0; i < this.styles.length; i++) {
      let rule = this.styles[i], style2 = rule.style;
      if (!(style2.indexOf(prop) != 0 || rule.context && !context.matchesContext(rule.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      style2.length > prop.length && (style2.charCodeAt(prop.length) != 61 || style2.slice(prop.length + 1) != value))) {
        if (rule.getAttrs) {
          let result = rule.getAttrs(value);
          if (result === !1)
            continue;
          rule.attrs = result || void 0;
        }
        return rule;
      }
    }
  }
  /**
  @internal
  */
  static schemaRules(schema) {
    let result = [];
    function insert(rule) {
      let priority = rule.priority == null ? 50 : rule.priority, i = 0;
      for (; i < result.length; i++) {
        let next = result[i];
        if ((next.priority == null ? 50 : next.priority) < priority)
          break;
      }
      result.splice(i, 0, rule);
    }
    for (let name in schema.marks) {
      let rules = schema.marks[name].spec.parseDOM;
      rules && rules.forEach((rule) => {
        insert(rule = copy(rule)), rule.mark || rule.ignore || rule.clearMark || (rule.mark = name);
      });
    }
    for (let name in schema.nodes) {
      let rules = schema.nodes[name].spec.parseDOM;
      rules && rules.forEach((rule) => {
        insert(rule = copy(rule)), rule.node || rule.ignore || rule.mark || (rule.node = name);
      });
    }
    return result;
  }
  /**
  Construct a DOM parser using the parsing rules listed in a
  schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
  [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
  */
  static fromSchema(schema) {
    return schema.cached.domParser || (schema.cached.domParser = new _DOMParser(schema, _DOMParser.schemaRules(schema)));
  }
}, blockTags = {
  address: !0,
  article: !0,
  aside: !0,
  blockquote: !0,
  body: !0,
  canvas: !0,
  dd: !0,
  div: !0,
  dl: !0,
  fieldset: !0,
  figcaption: !0,
  figure: !0,
  footer: !0,
  form: !0,
  h1: !0,
  h2: !0,
  h3: !0,
  h4: !0,
  h5: !0,
  h6: !0,
  header: !0,
  hgroup: !0,
  hr: !0,
  li: !0,
  noscript: !0,
  ol: !0,
  output: !0,
  p: !0,
  pre: !0,
  section: !0,
  table: !0,
  tfoot: !0,
  ul: !0
}, ignoreTags = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, listTags = { ol: !0, ul: !0 }, OPT_PRESERVE_WS = 1, OPT_PRESERVE_WS_FULL = 2, OPT_OPEN_LEFT = 4;
function wsOptionsFor(type, preserveWhitespace, base2) {
  return preserveWhitespace != null ? (preserveWhitespace ? OPT_PRESERVE_WS : 0) | (preserveWhitespace === "full" ? OPT_PRESERVE_WS_FULL : 0) : type && type.whitespace == "pre" ? OPT_PRESERVE_WS | OPT_PRESERVE_WS_FULL : base2 & ~OPT_OPEN_LEFT;
}
var NodeContext = class {
  constructor(type, attrs, marks, solid, match, options) {
    this.type = type, this.attrs = attrs, this.marks = marks, this.solid = solid, this.options = options, this.content = [], this.activeMarks = Mark.none, this.match = match || (options & OPT_OPEN_LEFT ? null : type.contentMatch);
  }
  findWrapping(node) {
    if (!this.match) {
      if (!this.type)
        return [];
      let fill = this.type.contentMatch.fillBefore(Fragment.from(node));
      if (fill)
        this.match = this.type.contentMatch.matchFragment(fill);
      else {
        let start2 = this.type.contentMatch, wrap2;
        return (wrap2 = start2.findWrapping(node.type)) ? (this.match = start2, wrap2) : null;
      }
    }
    return this.match.findWrapping(node.type);
  }
  finish(openEnd) {
    if (!(this.options & OPT_PRESERVE_WS)) {
      let last = this.content[this.content.length - 1], m;
      if (last && last.isText && (m = /[ \t\r\n\u000c]+$/.exec(last.text))) {
        let text2 = last;
        last.text.length == m[0].length ? this.content.pop() : this.content[this.content.length - 1] = text2.withText(text2.text.slice(0, text2.text.length - m[0].length));
      }
    }
    let content = Fragment.from(this.content);
    return !openEnd && this.match && (content = content.append(this.match.fillBefore(Fragment.empty, !0))), this.type ? this.type.create(this.attrs, content, this.marks) : content;
  }
  inlineContext(node) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : node.parentNode && !blockTags.hasOwnProperty(node.parentNode.nodeName.toLowerCase());
  }
}, ParseContext = class {
  constructor(parser, options, isOpen) {
    this.parser = parser, this.options = options, this.isOpen = isOpen, this.open = 0, this.localPreserveWS = !1;
    let topNode = options.topNode, topContext, topOptions = wsOptionsFor(null, options.preserveWhitespace, 0) | (isOpen ? OPT_OPEN_LEFT : 0);
    topNode ? topContext = new NodeContext(topNode.type, topNode.attrs, Mark.none, !0, options.topMatch || topNode.type.contentMatch, topOptions) : isOpen ? topContext = new NodeContext(null, null, Mark.none, !0, null, topOptions) : topContext = new NodeContext(parser.schema.topNodeType, null, Mark.none, !0, null, topOptions), this.nodes = [topContext], this.find = options.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  // Add a DOM node to the content. Text is inserted as text node,
  // otherwise, the node is passed to `addElement` or, if it has a
  // `style` attribute, `addElementWithStyles`.
  addDOM(dom, marks) {
    dom.nodeType == 3 ? this.addTextNode(dom, marks) : dom.nodeType == 1 && this.addElement(dom, marks);
  }
  addTextNode(dom, marks) {
    let value = dom.nodeValue, top = this.top, preserveWS = top.options & OPT_PRESERVE_WS_FULL ? "full" : this.localPreserveWS || (top.options & OPT_PRESERVE_WS) > 0, { schema } = this.parser;
    if (preserveWS === "full" || top.inlineContext(dom) || /[^ \t\r\n\u000c]/.test(value)) {
      if (preserveWS)
        if (preserveWS === "full")
          value = value.replace(/\r\n?/g, `
`);
        else if (schema.linebreakReplacement && /[\r\n]/.test(value) && this.top.findWrapping(schema.linebreakReplacement.create())) {
          let lines = value.split(/\r?\n|\r/);
          for (let i = 0; i < lines.length; i++)
            i && this.insertNode(schema.linebreakReplacement.create(), marks, !0), lines[i] && this.insertNode(schema.text(lines[i]), marks, !/\S/.test(lines[i]));
          value = "";
        } else
          value = value.replace(/\r?\n|\r/g, " ");
      else if (value = value.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(value) && this.open == this.nodes.length - 1) {
        let nodeBefore = top.content[top.content.length - 1], domNodeBefore = dom.previousSibling;
        (!nodeBefore || domNodeBefore && domNodeBefore.nodeName == "BR" || nodeBefore.isText && /[ \t\r\n\u000c]$/.test(nodeBefore.text)) && (value = value.slice(1));
      }
      value && this.insertNode(schema.text(value), marks, !/\S/.test(value)), this.findInText(dom);
    } else
      this.findInside(dom);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(dom, marks, matchAfter) {
    let outerWS = this.localPreserveWS, top = this.top;
    (dom.tagName == "PRE" || /pre/.test(dom.style && dom.style.whiteSpace)) && (this.localPreserveWS = !0);
    let name = dom.nodeName.toLowerCase(), ruleID;
    listTags.hasOwnProperty(name) && this.parser.normalizeLists && normalizeList(dom);
    let rule = this.options.ruleFromNode && this.options.ruleFromNode(dom) || (ruleID = this.parser.matchTag(dom, this, matchAfter));
    out: if (rule ? rule.ignore : ignoreTags.hasOwnProperty(name))
      this.findInside(dom), this.ignoreFallback(dom, marks);
    else if (!rule || rule.skip || rule.closeParent) {
      rule && rule.closeParent ? this.open = Math.max(0, this.open - 1) : rule && rule.skip.nodeType && (dom = rule.skip);
      let sync, oldNeedsBlock = this.needsBlock;
      if (blockTags.hasOwnProperty(name))
        top.content.length && top.content[0].isInline && this.open && (this.open--, top = this.top), sync = !0, top.type || (this.needsBlock = !0);
      else if (!dom.firstChild) {
        this.leafFallback(dom, marks);
        break out;
      }
      let innerMarks = rule && rule.skip ? marks : this.readStyles(dom, marks);
      innerMarks && this.addAll(dom, innerMarks), sync && this.sync(top), this.needsBlock = oldNeedsBlock;
    } else {
      let innerMarks = this.readStyles(dom, marks);
      innerMarks && this.addElementByRule(dom, rule, innerMarks, rule.consuming === !1 ? ruleID : void 0);
    }
    this.localPreserveWS = outerWS;
  }
  // Called for leaf DOM nodes that would otherwise be ignored
  leafFallback(dom, marks) {
    dom.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(dom.ownerDocument.createTextNode(`
`), marks);
  }
  // Called for ignored nodes
  ignoreFallback(dom, marks) {
    dom.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), marks, !0);
  }
  // Run any style parser associated with the node's styles. Either
  // return an updated array of marks, or null to indicate some of the
  // styles had a rule with `ignore` set.
  readStyles(dom, marks) {
    let styles = dom.style;
    if (styles && styles.length)
      for (let i = 0; i < this.parser.matchedStyles.length; i++) {
        let name = this.parser.matchedStyles[i], value = styles.getPropertyValue(name);
        if (value)
          for (let after = void 0; ; ) {
            let rule = this.parser.matchStyle(name, value, this, after);
            if (!rule)
              break;
            if (rule.ignore)
              return null;
            if (rule.clearMark ? marks = marks.filter((m) => !rule.clearMark(m)) : marks = marks.concat(this.parser.schema.marks[rule.mark].create(rule.attrs)), rule.consuming === !1)
              after = rule;
            else
              break;
          }
      }
    return marks;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
  addElementByRule(dom, rule, marks, continueAfter) {
    let sync, nodeType;
    if (rule.node)
      if (nodeType = this.parser.schema.nodes[rule.node], nodeType.isLeaf)
        this.insertNode(nodeType.create(rule.attrs), marks, dom.nodeName == "BR") || this.leafFallback(dom, marks);
      else {
        let inner = this.enter(nodeType, rule.attrs || null, marks, rule.preserveWhitespace);
        inner && (sync = !0, marks = inner);
      }
    else {
      let markType = this.parser.schema.marks[rule.mark];
      marks = marks.concat(markType.create(rule.attrs));
    }
    let startIn = this.top;
    if (nodeType && nodeType.isLeaf)
      this.findInside(dom);
    else if (continueAfter)
      this.addElement(dom, marks, continueAfter);
    else if (rule.getContent)
      this.findInside(dom), rule.getContent(dom, this.parser.schema).forEach((node) => this.insertNode(node, marks, !1));
    else {
      let contentDOM = dom;
      typeof rule.contentElement == "string" ? contentDOM = dom.querySelector(rule.contentElement) : typeof rule.contentElement == "function" ? contentDOM = rule.contentElement(dom) : rule.contentElement && (contentDOM = rule.contentElement), this.findAround(dom, contentDOM, !0), this.addAll(contentDOM, marks), this.findAround(dom, contentDOM, !1);
    }
    sync && this.sync(startIn) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(parent, marks, startIndex, endIndex) {
    let index = startIndex || 0;
    for (let dom = startIndex ? parent.childNodes[startIndex] : parent.firstChild, end = endIndex == null ? null : parent.childNodes[endIndex]; dom != end; dom = dom.nextSibling, ++index)
      this.findAtPoint(parent, index), this.addDOM(dom, marks);
    this.findAtPoint(parent, index);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(node, marks, cautious) {
    let route, sync;
    for (let depth = this.open, penalty = 0; depth >= 0; depth--) {
      let cx = this.nodes[depth], found2 = cx.findWrapping(node);
      if (found2 && (!route || route.length > found2.length + penalty) && (route = found2, sync = cx, !found2.length))
        break;
      if (cx.solid) {
        if (cautious)
          break;
        penalty += 2;
      }
    }
    if (!route)
      return null;
    this.sync(sync);
    for (let i = 0; i < route.length; i++)
      marks = this.enterInner(route[i], null, marks, !1);
    return marks;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(node, marks, cautious) {
    if (node.isInline && this.needsBlock && !this.top.type) {
      let block = this.textblockFromContext();
      block && (marks = this.enterInner(block, null, marks));
    }
    let innerMarks = this.findPlace(node, marks, cautious);
    if (innerMarks) {
      this.closeExtra();
      let top = this.top;
      top.match && (top.match = top.match.matchType(node.type));
      let nodeMarks = Mark.none;
      for (let m of innerMarks.concat(node.marks))
        (top.type ? top.type.allowsMarkType(m.type) : markMayApply(m.type, node.type)) && (nodeMarks = m.addToSet(nodeMarks));
      return top.content.push(node.mark(nodeMarks)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(type, attrs, marks, preserveWS) {
    let innerMarks = this.findPlace(type.create(attrs), marks, !1);
    return innerMarks && (innerMarks = this.enterInner(type, attrs, marks, !0, preserveWS)), innerMarks;
  }
  // Open a node of the given type
  enterInner(type, attrs, marks, solid = !1, preserveWS) {
    this.closeExtra();
    let top = this.top;
    top.match = top.match && top.match.matchType(type);
    let options = wsOptionsFor(type, preserveWS, top.options);
    top.options & OPT_OPEN_LEFT && top.content.length == 0 && (options |= OPT_OPEN_LEFT);
    let applyMarks = Mark.none;
    return marks = marks.filter((m) => (top.type ? top.type.allowsMarkType(m.type) : markMayApply(m.type, type)) ? (applyMarks = m.addToSet(applyMarks), !1) : !0), this.nodes.push(new NodeContext(type, attrs, applyMarks, solid, null, options)), this.open++, marks;
  }
  // Make sure all nodes above this.open are finished and added to
  // their parents
  closeExtra(openEnd = !1) {
    let i = this.nodes.length - 1;
    if (i > this.open) {
      for (; i > this.open; i--)
        this.nodes[i - 1].content.push(this.nodes[i].finish(openEnd));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(to) {
    for (let i = this.open; i >= 0; i--) {
      if (this.nodes[i] == to)
        return this.open = i, !0;
      this.localPreserveWS && (this.nodes[i].options |= OPT_PRESERVE_WS);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let pos = 0;
    for (let i = this.open; i >= 0; i--) {
      let content = this.nodes[i].content;
      for (let j2 = content.length - 1; j2 >= 0; j2--)
        pos += content[j2].nodeSize;
      i && pos++;
    }
    return pos;
  }
  findAtPoint(parent, offset) {
    if (this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].node == parent && this.find[i].offset == offset && (this.find[i].pos = this.currentPos);
  }
  findInside(parent) {
    if (this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].pos == null && parent.nodeType == 1 && parent.contains(this.find[i].node) && (this.find[i].pos = this.currentPos);
  }
  findAround(parent, content, before) {
    if (parent != content && this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].pos == null && parent.nodeType == 1 && parent.contains(this.find[i].node) && content.compareDocumentPosition(this.find[i].node) & (before ? 2 : 4) && (this.find[i].pos = this.currentPos);
  }
  findInText(textNode) {
    if (this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].node == textNode && (this.find[i].pos = this.currentPos - (textNode.nodeValue.length - this.find[i].offset));
  }
  // Determines whether the given context string matches this context.
  matchesContext(context) {
    if (context.indexOf("|") > -1)
      return context.split(/\s*\|\s*/).some(this.matchesContext, this);
    let parts = context.split("/"), option = this.options.context, useRoot = !this.isOpen && (!option || option.parent.type == this.nodes[0].type), minDepth = -(option ? option.depth + 1 : 0) + (useRoot ? 0 : 1), match = (i, depth) => {
      for (; i >= 0; i--) {
        let part = parts[i];
        if (part == "") {
          if (i == parts.length - 1 || i == 0)
            continue;
          for (; depth >= minDepth; depth--)
            if (match(i - 1, depth))
              return !0;
          return !1;
        } else {
          let next = depth > 0 || depth == 0 && useRoot ? this.nodes[depth].type : option && depth >= minDepth ? option.node(depth - minDepth).type : null;
          if (!next || next.name != part && !next.isInGroup(part))
            return !1;
          depth--;
        }
      }
      return !0;
    };
    return match(parts.length - 1, this.open);
  }
  textblockFromContext() {
    let $context = this.options.context;
    if ($context)
      for (let d = $context.depth; d >= 0; d--) {
        let deflt = $context.node(d).contentMatchAt($context.indexAfter(d)).defaultType;
        if (deflt && deflt.isTextblock && deflt.defaultAttrs)
          return deflt;
      }
    for (let name in this.parser.schema.nodes) {
      let type = this.parser.schema.nodes[name];
      if (type.isTextblock && type.defaultAttrs)
        return type;
    }
  }
};
function normalizeList(dom) {
  for (let child = dom.firstChild, prevItem = null; child; child = child.nextSibling) {
    let name = child.nodeType == 1 ? child.nodeName.toLowerCase() : null;
    name && listTags.hasOwnProperty(name) && prevItem ? (prevItem.appendChild(child), child = prevItem) : name == "li" ? prevItem = child : name && (prevItem = null);
  }
}
function matches(dom, selector) {
  return (dom.matches || dom.msMatchesSelector || dom.webkitMatchesSelector || dom.mozMatchesSelector).call(dom, selector);
}
function copy(obj) {
  let copy2 = {};
  for (let prop in obj)
    copy2[prop] = obj[prop];
  return copy2;
}
function markMayApply(markType, nodeType) {
  let nodes = nodeType.schema.nodes;
  for (let name in nodes) {
    let parent = nodes[name];
    if (!parent.allowsMarkType(markType))
      continue;
    let seen = [], scan = (match) => {
      seen.push(match);
      for (let i = 0; i < match.edgeCount; i++) {
        let { type, next } = match.edge(i);
        if (type == nodeType || seen.indexOf(next) < 0 && scan(next))
          return !0;
      }
    };
    if (scan(parent.contentMatch))
      return !0;
  }
}
var DOMSerializer = class _DOMSerializer {
  /**
  Create a serializer. `nodes` should map node names to functions
  that take a node and return a description of the corresponding
  DOM. `marks` does the same for mark names, but also gets an
  argument that tells it whether the mark's content is block or
  inline content (for typical use, it'll always be inline). A mark
  serializer may be `null` to indicate that marks of that type
  should not be serialized.
  */
  constructor(nodes, marks) {
    this.nodes = nodes, this.marks = marks;
  }
  /**
  Serialize the content of this fragment to a DOM fragment. When
  not in the browser, the `document` option, containing a DOM
  document, should be passed so that the serializer can create
  nodes.
  */
  serializeFragment(fragment, options = {}, target) {
    target || (target = doc(options).createDocumentFragment());
    let top = target, active = [];
    return fragment.forEach((node) => {
      if (active.length || node.marks.length) {
        let keep = 0, rendered = 0;
        for (; keep < active.length && rendered < node.marks.length; ) {
          let next = node.marks[rendered];
          if (!this.marks[next.type.name]) {
            rendered++;
            continue;
          }
          if (!next.eq(active[keep][0]) || next.type.spec.spanning === !1)
            break;
          keep++, rendered++;
        }
        for (; keep < active.length; )
          top = active.pop()[1];
        for (; rendered < node.marks.length; ) {
          let add = node.marks[rendered++], markDOM = this.serializeMark(add, node.isInline, options);
          markDOM && (active.push([add, top]), top.appendChild(markDOM.dom), top = markDOM.contentDOM || markDOM.dom);
        }
      }
      top.appendChild(this.serializeNodeInner(node, options));
    }), target;
  }
  /**
  @internal
  */
  serializeNodeInner(node, options) {
    if (node.isText)
      return doc(options).createTextNode(node.text);
    let { dom, contentDOM } = renderSpec(doc(options), this.nodes[node.type.name](node), null, node.attrs);
    if (contentDOM) {
      if (node.isLeaf)
        throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(node.content, options, contentDOM);
    }
    return dom;
  }
  /**
  Serialize this node to a DOM node. This can be useful when you
  need to serialize a part of a document, as opposed to the whole
  document. To serialize a whole document, use
  [`serializeFragment`](https://prosemirror.net/docs/ref/#model.DOMSerializer.serializeFragment) on
  its [content](https://prosemirror.net/docs/ref/#model.Node.content).
  */
  serializeNode(node, options = {}) {
    let dom = this.serializeNodeInner(node, options);
    for (let i = node.marks.length - 1; i >= 0; i--) {
      let wrap2 = this.serializeMark(node.marks[i], node.isInline, options);
      wrap2 && ((wrap2.contentDOM || wrap2.dom).appendChild(dom), dom = wrap2.dom);
    }
    return dom;
  }
  /**
  @internal
  */
  serializeMark(mark, inline2, options = {}) {
    let toDOM = this.marks[mark.type.name];
    return toDOM && renderSpec(doc(options), toDOM(mark, inline2), null, mark.attrs);
  }
  static renderSpec(doc3, structure, xmlNS = null, blockArraysIn) {
    return typeof structure == "string" ? { dom: doc3.createTextNode(structure) } : renderSpec(doc3, structure, xmlNS, blockArraysIn);
  }
  /**
  Build a serializer using the [`toDOM`](https://prosemirror.net/docs/ref/#model.NodeSpec.toDOM)
  properties in a schema's node and mark specs.
  */
  static fromSchema(schema) {
    return schema.cached.domSerializer || (schema.cached.domSerializer = new _DOMSerializer(this.nodesFromSchema(schema), this.marksFromSchema(schema)));
  }
  /**
  Gather the serializers in a schema's node specs into an object.
  This can be useful as a base to build a custom serializer from.
  */
  static nodesFromSchema(schema) {
    let result = gatherToDOM(schema.nodes);
    return result.text || (result.text = (node) => node.text), result;
  }
  /**
  Gather the serializers in a schema's mark specs into an object.
  */
  static marksFromSchema(schema) {
    return gatherToDOM(schema.marks);
  }
};
function gatherToDOM(obj) {
  let result = {};
  for (let name in obj) {
    let toDOM = obj[name].spec.toDOM;
    toDOM && (result[name] = toDOM);
  }
  return result;
}
function doc(options) {
  return options.document || window.document;
}
var suspiciousAttributeCache = /* @__PURE__ */ new WeakMap();
function suspiciousAttributes(attrs) {
  let value = suspiciousAttributeCache.get(attrs);
  return value === void 0 && suspiciousAttributeCache.set(attrs, value = suspiciousAttributesInner(attrs)), value;
}
function suspiciousAttributesInner(attrs) {
  let result = null;
  function scan(value) {
    if (value && typeof value == "object")
      if (Array.isArray(value))
        if (typeof value[0] == "string")
          result || (result = []), result.push(value);
        else
          for (let i = 0; i < value.length; i++)
            scan(value[i]);
      else
        for (let prop in value)
          scan(value[prop]);
  }
  return scan(attrs), result;
}
function renderSpec(doc3, structure, xmlNS, blockArraysIn) {
  if (structure.nodeType == 1)
    return { dom: structure };
  if (structure.dom && structure.dom.nodeType == 1)
    return structure;
  let tagName = structure[0], suspicious;
  if (typeof tagName != "string")
    throw new RangeError("Invalid array passed to renderSpec");
  if (blockArraysIn && (suspicious = suspiciousAttributes(blockArraysIn)) && suspicious.indexOf(structure) > -1)
    throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let space = tagName.indexOf(" ");
  space > 0 && (xmlNS = tagName.slice(0, space), tagName = tagName.slice(space + 1));
  let contentDOM, dom = xmlNS ? doc3.createElementNS(xmlNS, tagName) : doc3.createElement(tagName), attrs = structure[1], start2 = 1;
  if (attrs && typeof attrs == "object" && attrs.nodeType == null && !Array.isArray(attrs)) {
    start2 = 2;
    for (let name in attrs)
      if (attrs[name] != null) {
        let space2 = name.indexOf(" ");
        space2 > 0 ? dom.setAttributeNS(name.slice(0, space2), name.slice(space2 + 1), attrs[name]) : name == "style" && dom.style ? dom.style.cssText = attrs[name] : dom.setAttribute(name, attrs[name]);
      }
  }
  for (let i = start2; i < structure.length; i++) {
    let child = structure[i];
    if (child === 0) {
      if (i < structure.length - 1 || i > start2)
        throw new RangeError("Content hole must be the only child of its parent node");
      return { dom, contentDOM: dom };
    } else if (typeof child == "string")
      dom.appendChild(doc3.createTextNode(child));
    else {
      let { dom: inner, contentDOM: innerContent } = renderSpec(doc3, child, xmlNS, blockArraysIn);
      if (dom.appendChild(inner), innerContent) {
        if (contentDOM)
          throw new RangeError("Multiple content holes");
        contentDOM = innerContent;
      }
    }
  }
  return { dom, contentDOM };
}

// node_modules/prosemirror-transform/dist/index.js
var lower16 = 65535, factor16 = Math.pow(2, 16);
function makeRecover(index, offset) {
  return index + offset * factor16;
}
function recoverIndex(value) {
  return value & lower16;
}
function recoverOffset(value) {
  return (value - (value & lower16)) / factor16;
}
var DEL_BEFORE = 1, DEL_AFTER = 2, DEL_ACROSS = 4, DEL_SIDE = 8, MapResult = class {
  /**
  @internal
  */
  constructor(pos, delInfo, recover) {
    this.pos = pos, this.delInfo = delInfo, this.recover = recover;
  }
  /**
  Tells you whether the position was deleted, that is, whether the
  step removed the token on the side queried (via the `assoc`)
  argument from the document.
  */
  get deleted() {
    return (this.delInfo & DEL_SIDE) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (DEL_BEFORE | DEL_ACROSS)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (DEL_AFTER | DEL_ACROSS)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & DEL_ACROSS) > 0;
  }
}, StepMap = class _StepMap {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(ranges, inverted = !1) {
    if (this.ranges = ranges, this.inverted = inverted, !ranges.length && _StepMap.empty)
      return _StepMap.empty;
  }
  /**
  @internal
  */
  recover(value) {
    let diff = 0, index = recoverIndex(value);
    if (!this.inverted)
      for (let i = 0; i < index; i++)
        diff += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[index * 3] + diff + recoverOffset(value);
  }
  mapResult(pos, assoc = 1) {
    return this._map(pos, assoc, !1);
  }
  map(pos, assoc = 1) {
    return this._map(pos, assoc, !0);
  }
  /**
  @internal
  */
  _map(pos, assoc, simple) {
    let diff = 0, oldIndex = this.inverted ? 2 : 1, newIndex = this.inverted ? 1 : 2;
    for (let i = 0; i < this.ranges.length; i += 3) {
      let start2 = this.ranges[i] - (this.inverted ? diff : 0);
      if (start2 > pos)
        break;
      let oldSize = this.ranges[i + oldIndex], newSize = this.ranges[i + newIndex], end = start2 + oldSize;
      if (pos <= end) {
        let side = oldSize ? pos == start2 ? -1 : pos == end ? 1 : assoc : assoc, result = start2 + diff + (side < 0 ? 0 : newSize);
        if (simple)
          return result;
        let recover = pos == (assoc < 0 ? start2 : end) ? null : makeRecover(i / 3, pos - start2), del2 = 0;
        return oldSize && (del2 |= pos == start2 ? DEL_AFTER : pos == end ? DEL_BEFORE : DEL_ACROSS, (assoc < 0 ? pos != start2 : pos != end) && (del2 |= DEL_SIDE)), new MapResult(result, del2, recover);
      }
      diff += newSize - oldSize;
    }
    return simple ? pos + diff : new MapResult(pos + diff, 0, null);
  }
  /**
  @internal
  */
  touches(pos, recover) {
    let diff = 0, index = recoverIndex(recover), oldIndex = this.inverted ? 2 : 1, newIndex = this.inverted ? 1 : 2;
    for (let i = 0; i < this.ranges.length; i += 3) {
      let start2 = this.ranges[i] - (this.inverted ? diff : 0);
      if (start2 > pos)
        break;
      let oldSize = this.ranges[i + oldIndex], end = start2 + oldSize;
      if (pos <= end && i == index * 3)
        return !0;
      diff += this.ranges[i + newIndex] - oldSize;
    }
    return !1;
  }
  /**
  Calls the given function on each of the changed ranges included in
  this map.
  */
  forEach(f) {
    let oldIndex = this.inverted ? 2 : 1, newIndex = this.inverted ? 1 : 2;
    for (let i = 0, diff = 0; i < this.ranges.length; i += 3) {
      let start2 = this.ranges[i], oldStart = start2 - (this.inverted ? diff : 0), newStart = start2 + (this.inverted ? 0 : diff), oldSize = this.ranges[i + oldIndex], newSize = this.ranges[i + newIndex];
      f(oldStart, oldStart + oldSize, newStart, newStart + newSize), diff += newSize - oldSize;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new _StepMap(this.ranges, !this.inverted);
  }
  /**
  @internal
  */
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  /**
  Create a map that moves all positions by offset `n` (which may be
  negative). This can be useful when applying steps meant for a
  sub-document to a larger document, or vice-versa.
  */
  static offset(n) {
    return n == 0 ? _StepMap.empty : new _StepMap(n < 0 ? [0, -n, 0] : [0, 0, n]);
  }
};
StepMap.empty = new StepMap([]);
var Mapping = class _Mapping {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(maps, mirror2, from2 = 0, to = maps ? maps.length : 0) {
    this.mirror = mirror2, this.from = from2, this.to = to, this._maps = maps || [], this.ownData = !(maps || mirror2);
  }
  /**
  The step maps in this mapping.
  */
  get maps() {
    return this._maps;
  }
  /**
  Create a mapping that maps only through a part of this one.
  */
  slice(from2 = 0, to = this.maps.length) {
    return new _Mapping(this._maps, this.mirror, from2, to);
  }
  /**
  Add a step map to the end of this mapping. If `mirrors` is
  given, it should be the index of the step map that is the mirror
  image of this one.
  */
  appendMap(map2, mirrors) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(map2), mirrors != null && this.setMirror(this._maps.length - 1, mirrors);
  }
  /**
  Add all the step maps in a given mapping to this one (preserving
  mirroring information).
  */
  appendMapping(mapping) {
    for (let i = mapping.from, startSize = this._maps.length; i < mapping.to; i++) {
      let mirr = mapping.getMirror(i);
      mirr != null && (mirr = mirr < i && mirr >= mapping.from ? startSize + (mirr - mapping.from) : void 0), this.appendMap(mapping._maps[i], mirr);
    }
  }
  /**
  Finds the offset of the step map that mirrors the map at the
  given offset, in this mapping (as per the second argument to
  `appendMap`).
  */
  getMirror(n) {
    if (this.mirror) {
      for (let i = 0; i < this.mirror.length; i++)
        if (this.mirror[i] == n)
          return this.mirror[i + (i % 2 ? -1 : 1)];
    }
  }
  /**
  @internal
  */
  setMirror(n, m) {
    this.mirror || (this.mirror = []), this.mirror.push(n, m);
  }
  /**
  Append the inverse of the given mapping to this one.
  */
  appendMappingInverted(mapping) {
    for (let i = mapping.to - 1, totalSize = this._maps.length + mapping._maps.length; i >= mapping.from; i--) {
      let mirr = mapping.getMirror(i);
      mirr != null && (mirr = mirr > i && mirr < mapping.to ? totalSize - (mirr - mapping.from) - 1 : void 0), this.appendMap(mapping._maps[i].invert(), mirr);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let inverse = new _Mapping();
    return inverse.appendMappingInverted(this), inverse;
  }
  /**
  Map a position through this mapping.
  */
  map(pos, assoc = 1) {
    if (this.mirror)
      return this._map(pos, assoc, !0);
    for (let i = this.from; i < this.to; i++)
      pos = this._maps[i].map(pos, assoc);
    return pos;
  }
  /**
  Map a position through this mapping, returning a mapping
  result.
  */
  mapResult(pos, assoc = 1) {
    return this._map(pos, assoc, !1);
  }
  /**
  @internal
  */
  _map(pos, assoc, simple) {
    let delInfo = 0;
    for (let i = this.from; i < this.to; i++) {
      let map2 = this._maps[i], result = map2.mapResult(pos, assoc);
      if (result.recover != null) {
        let corr = this.getMirror(i);
        if (corr != null && corr > i && corr < this.to) {
          i = corr, pos = this._maps[corr].recover(result.recover);
          continue;
        }
      }
      delInfo |= result.delInfo, pos = result.pos;
    }
    return simple ? pos : new MapResult(pos, delInfo, null);
  }
}, stepsByID = /* @__PURE__ */ Object.create(null), Step = class {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return StepMap.empty;
  }
  /**
  Try to merge this step with another one, to be applied directly
  after it. Returns the merged step when possible, null if the
  steps can't be merged.
  */
  merge(other) {
    return null;
  }
  /**
  Deserialize a step from its JSON representation. Will call
  through to the step class' own implementation of this method.
  */
  static fromJSON(schema, json) {
    if (!json || !json.stepType)
      throw new RangeError("Invalid input for Step.fromJSON");
    let type = stepsByID[json.stepType];
    if (!type)
      throw new RangeError(`No step type ${json.stepType} defined`);
    return type.fromJSON(schema, json);
  }
  /**
  To be able to serialize steps to JSON, each step needs a string
  ID to attach to its JSON representation. Use this method to
  register an ID for your step classes. Try to pick something
  that's unlikely to clash with steps from other modules.
  */
  static jsonID(id, stepClass) {
    if (id in stepsByID)
      throw new RangeError("Duplicate use of step JSON ID " + id);
    return stepsByID[id] = stepClass, stepClass.prototype.jsonID = id, stepClass;
  }
}, StepResult = class _StepResult {
  /**
  @internal
  */
  constructor(doc3, failed) {
    this.doc = doc3, this.failed = failed;
  }
  /**
  Create a successful step result.
  */
  static ok(doc3) {
    return new _StepResult(doc3, null);
  }
  /**
  Create a failed step result.
  */
  static fail(message) {
    return new _StepResult(null, message);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(doc3, from2, to, slice2) {
    try {
      return _StepResult.ok(doc3.replace(from2, to, slice2));
    } catch (e) {
      if (e instanceof ReplaceError)
        return _StepResult.fail(e.message);
      throw e;
    }
  }
};
function mapFragment(fragment, f, parent) {
  let mapped = [];
  for (let i = 0; i < fragment.childCount; i++) {
    let child = fragment.child(i);
    child.content.size && (child = child.copy(mapFragment(child.content, f, child))), child.isInline && (child = f(child, parent, i)), mapped.push(child);
  }
  return Fragment.fromArray(mapped);
}
var AddMarkStep = class _AddMarkStep extends Step {
  /**
  Create a mark step.
  */
  constructor(from2, to, mark) {
    super(), this.from = from2, this.to = to, this.mark = mark;
  }
  apply(doc3) {
    let oldSlice = doc3.slice(this.from, this.to), $from = doc3.resolve(this.from), parent = $from.node($from.sharedDepth(this.to)), slice2 = new Slice(mapFragment(oldSlice.content, (node, parent2) => !node.isAtom || !parent2.type.allowsMarkType(this.mark.type) ? node : node.mark(this.mark.addToSet(node.marks)), parent), oldSlice.openStart, oldSlice.openEnd);
    return StepResult.fromReplace(doc3, this.from, this.to, slice2);
  }
  invert(doc3) {
    let steps = [];
    return doc3.nodesBetween(this.from, this.to, (node, pos) => {
      if (node.isInline && node.isAtom) {
        let added = this.mark.addToSet(node.marks);
        if (!Mark.sameSet(added, node.marks)) {
          let from2 = Math.max(this.from, pos), to = Math.min(this.to, pos + node.nodeSize);
          pushMarkStep(RemoveMarkStep, from2, to, this.mark, steps);
          for (let mark of node.marks)
            mark.isInSet(added) || pushMarkStep(_AddMarkStep, from2, to, mark, steps);
        }
      }
    }), steps.length == 1 ? steps[0] : new MarkSetStep(steps);
  }
  map(mapping) {
    let from2 = mapping.map(this.from, 1), to = mapping.map(this.to, -1);
    return from2 >= to ? null : new _AddMarkStep(from2, to, this.mark);
  }
  merge(other) {
    return other instanceof _AddMarkStep && other.mark.eq(this.mark) && this.from <= other.to && this.to >= other.from ? new _AddMarkStep(Math.min(this.from, other.from), Math.max(this.to, other.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "addMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(schema, json) {
    if (typeof json.from != "number" || typeof json.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new _AddMarkStep(json.from, json.to, schema.markFromJSON(json.mark));
  }
};
Step.jsonID("addMark", AddMarkStep);
var RemoveMarkStep = class _RemoveMarkStep extends Step {
  /**
  Create a mark-removing step.
  */
  constructor(from2, to, mark) {
    super(), this.from = from2, this.to = to, this.mark = mark;
  }
  apply(doc3) {
    let oldSlice = doc3.slice(this.from, this.to), slice2 = new Slice(mapFragment(oldSlice.content, (node) => node.mark(this.mark.removeFromSet(node.marks)), doc3), oldSlice.openStart, oldSlice.openEnd);
    return StepResult.fromReplace(doc3, this.from, this.to, slice2);
  }
  invert(doc3) {
    let steps = [];
    return doc3.nodesBetween(this.from, this.to, (node, pos) => {
      node.isInline && node.isAtom && this.mark.isInSet(node.marks) && pushMarkStep(AddMarkStep, Math.max(this.from, pos), Math.min(this.to, pos + node.nodeSize), this.mark, steps);
    }), steps.length == 1 ? steps[0] : new MarkSetStep(steps);
  }
  map(mapping) {
    let from2 = mapping.map(this.from, 1), to = mapping.map(this.to, -1);
    return from2 >= to ? null : new _RemoveMarkStep(from2, to, this.mark);
  }
  merge(other) {
    return other instanceof _RemoveMarkStep && other.mark.eq(this.mark) && this.from <= other.to && this.to >= other.from ? new _RemoveMarkStep(Math.min(this.from, other.from), Math.max(this.to, other.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "removeMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(schema, json) {
    if (typeof json.from != "number" || typeof json.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new _RemoveMarkStep(json.from, json.to, schema.markFromJSON(json.mark));
  }
};
Step.jsonID("removeMark", RemoveMarkStep);
function pushMarkStep(cls, from2, to, mark, target) {
  let last = target.length ? target[target.length - 1] : null;
  last && last instanceof cls && last.to == from2 && last.mark.eq(mark) ? target[target.length - 1] = new cls(last.from, to, mark) : target.push(new cls(from2, to, mark));
}
var MarkSetStep = class _MarkSetStep extends Step {
  constructor(steps) {
    super(), this.steps = steps;
  }
  apply(doc3) {
    for (let step of this.steps) {
      let result = step.apply(doc3);
      if (!result.doc)
        return result;
      doc3 = result.doc;
    }
    return new StepResult(doc3, null);
  }
  invert(doc3) {
    return new _MarkSetStep(this.steps.map((s) => s.invert(doc3)));
  }
  map(mapping) {
    let result = [];
    for (let step of this.steps) {
      let mapped = step.map(mapping);
      mapped && result.push(mapped);
    }
    return result.length ? new _MarkSetStep(result) : null;
  }
  toJSON() {
    return { stepType: "markSet", steps: this.steps.map((s) => s.toJSON()) };
  }
  static fromJSON(schema, json) {
    if (!Array.isArray(json.steps) || !json.steps.every((s) => s.stepType == "addMark" || s.stepType == "removeMark"))
      throw new RangeError("Invalid JSON for MarkSetStep");
    return new _MarkSetStep(json.steps.map((s) => Step.fromJSON(schema, s)));
  }
};
Step.jsonID("markSet", MarkSetStep);
var AddNodeMarkStep = class _AddNodeMarkStep extends Step {
  /**
  Create a node mark step.
  */
  constructor(pos, mark) {
    super(), this.pos = pos, this.mark = mark;
  }
  apply(doc3) {
    let node = doc3.nodeAt(this.pos);
    if (!node)
      return StepResult.fail("No node at mark step's position");
    let updated = node.type.create(node.attrs, null, this.mark.addToSet(node.marks));
    return StepResult.fromReplace(doc3, this.pos, this.pos + 1, new Slice(Fragment.from(updated), 0, node.isLeaf ? 0 : 1));
  }
  invert(doc3) {
    let node = doc3.nodeAt(this.pos);
    if (node) {
      let newSet = this.mark.addToSet(node.marks);
      if (newSet.length == node.marks.length) {
        for (let i = 0; i < node.marks.length; i++)
          if (!node.marks[i].isInSet(newSet))
            return new _AddNodeMarkStep(this.pos, node.marks[i]);
        return new _AddNodeMarkStep(this.pos, this.mark);
      }
    }
    return new RemoveNodeMarkStep(this.pos, this.mark);
  }
  map(mapping) {
    let pos = mapping.mapResult(this.pos, 1);
    return pos.deletedAfter ? null : new _AddNodeMarkStep(pos.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(schema, json) {
    if (typeof json.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new _AddNodeMarkStep(json.pos, schema.markFromJSON(json.mark));
  }
};
Step.jsonID("addNodeMark", AddNodeMarkStep);
var RemoveNodeMarkStep = class _RemoveNodeMarkStep extends Step {
  /**
  Create a mark-removing step.
  */
  constructor(pos, mark) {
    super(), this.pos = pos, this.mark = mark;
  }
  apply(doc3) {
    let node = doc3.nodeAt(this.pos);
    if (!node)
      return StepResult.fail("No node at mark step's position");
    let updated = node.type.create(node.attrs, null, this.mark.removeFromSet(node.marks));
    return StepResult.fromReplace(doc3, this.pos, this.pos + 1, new Slice(Fragment.from(updated), 0, node.isLeaf ? 0 : 1));
  }
  invert(doc3) {
    let node = doc3.nodeAt(this.pos);
    return !node || !this.mark.isInSet(node.marks) ? this : new AddNodeMarkStep(this.pos, this.mark);
  }
  map(mapping) {
    let pos = mapping.mapResult(this.pos, 1);
    return pos.deletedAfter ? null : new _RemoveNodeMarkStep(pos.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(schema, json) {
    if (typeof json.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new _RemoveNodeMarkStep(json.pos, schema.markFromJSON(json.mark));
  }
};
Step.jsonID("removeNodeMark", RemoveNodeMarkStep);
var ReplaceStep = class _ReplaceStep extends Step {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(from2, to, slice2, structure = !1) {
    super(), this.from = from2, this.to = to, this.slice = slice2, this.structure = structure;
  }
  apply(doc3) {
    return this.structure && contentBetween(doc3, this.from, this.to) ? StepResult.fail("Structure replace would overwrite content") : StepResult.fromReplace(doc3, this.from, this.to, this.slice);
  }
  getMap() {
    return new StepMap([this.from, this.to - this.from, this.slice.size]);
  }
  invert(doc3) {
    return new _ReplaceStep(this.from, this.from + this.slice.size, doc3.slice(this.from, this.to));
  }
  map(mapping) {
    let to = mapping.mapResult(this.to, -1), from2 = this.from == this.to && _ReplaceStep.MAP_BIAS < 0 ? to : mapping.mapResult(this.from, 1);
    return from2.deletedAcross && to.deletedAcross ? null : new _ReplaceStep(from2.pos, Math.max(from2.pos, to.pos), this.slice, this.structure);
  }
  merge(other) {
    if (!(other instanceof _ReplaceStep) || other.structure || this.structure)
      return null;
    if (this.from + this.slice.size == other.from && !this.slice.openEnd && !other.slice.openStart) {
      let slice2 = this.slice.size + other.slice.size == 0 ? Slice.empty : new Slice(this.slice.content.append(other.slice.content), this.slice.openStart, other.slice.openEnd);
      return new _ReplaceStep(this.from, this.to + (other.to - other.from), slice2, this.structure);
    } else if (other.to == this.from && !this.slice.openStart && !other.slice.openEnd) {
      let slice2 = this.slice.size + other.slice.size == 0 ? Slice.empty : new Slice(other.slice.content.append(this.slice.content), other.slice.openStart, this.slice.openEnd);
      return new _ReplaceStep(other.from, this.to, slice2, this.structure);
    } else
      return null;
  }
  toJSON() {
    let json = { stepType: "replace", from: this.from, to: this.to };
    return this.slice.size && (json.slice = this.slice.toJSON()), this.structure && (json.structure = !0), json;
  }
  /**
  @internal
  */
  static fromJSON(schema, json) {
    if (typeof json.from != "number" || typeof json.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new _ReplaceStep(json.from, json.to, Slice.fromJSON(schema, json.slice), !!json.structure);
  }
};
ReplaceStep.MAP_BIAS = 1;
Step.jsonID("replace", ReplaceStep);
var ReplaceAroundStep = class _ReplaceAroundStep extends Step {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(from2, to, gapFrom, gapTo, slice2, insert, structure = !1) {
    super(), this.from = from2, this.to = to, this.gapFrom = gapFrom, this.gapTo = gapTo, this.slice = slice2, this.insert = insert, this.structure = structure;
  }
  apply(doc3) {
    if (this.structure && (contentBetween(doc3, this.from, this.gapFrom) || contentBetween(doc3, this.gapTo, this.to)))
      return StepResult.fail("Structure gap-replace would overwrite content");
    let gap = doc3.slice(this.gapFrom, this.gapTo);
    if (gap.openStart || gap.openEnd)
      return StepResult.fail("Gap is not a flat range");
    let inserted = this.slice.insertAt(this.insert, gap.content);
    return inserted ? StepResult.fromReplace(doc3, this.from, this.to, inserted) : StepResult.fail("Content does not fit in gap");
  }
  getMap() {
    return new StepMap([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert
    ]);
  }
  invert(doc3) {
    let gap = this.gapTo - this.gapFrom;
    return new _ReplaceAroundStep(this.from, this.from + this.slice.size + gap, this.from + this.insert, this.from + this.insert + gap, doc3.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(mapping) {
    let from2 = mapping.mapResult(this.from, 1), to = mapping.mapResult(this.to, -1), gapFrom = this.from == this.gapFrom ? from2.pos : mapping.map(this.gapFrom, -1), gapTo = this.to == this.gapTo ? to.pos : mapping.map(this.gapTo, 1);
    return from2.deletedAcross && to.deletedAcross || gapFrom < from2.pos || gapTo > to.pos || gapFrom > gapTo ? null : new _ReplaceAroundStep(from2.pos, to.pos, gapFrom, gapTo, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let json = {
      stepType: "replaceAround",
      from: this.from,
      to: this.to,
      gapFrom: this.gapFrom,
      gapTo: this.gapTo,
      insert: this.insert
    };
    return this.slice.size && (json.slice = this.slice.toJSON()), this.structure && (json.structure = !0), json;
  }
  /**
  @internal
  */
  static fromJSON(schema, json) {
    if (typeof json.from != "number" || typeof json.to != "number" || typeof json.gapFrom != "number" || typeof json.gapTo != "number" || typeof json.insert != "number")
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new _ReplaceAroundStep(json.from, json.to, json.gapFrom, json.gapTo, Slice.fromJSON(schema, json.slice), json.insert, !!json.structure);
  }
};
Step.jsonID("replaceAround", ReplaceAroundStep);
function contentBetween(doc3, from2, to) {
  let $from = doc3.resolve(from2), dist = to - from2, depth = $from.depth;
  for (; dist > 0 && depth > 0 && $from.indexAfter(depth) == $from.node(depth).childCount; )
    depth--, dist--;
  if (dist > 0) {
    let next = $from.node(depth).maybeChild($from.indexAfter(depth));
    for (; dist > 0; ) {
      if (!next || next.isLeaf)
        return !0;
      next = next.firstChild, dist--;
    }
  }
  return !1;
}
function addMark(tr2, from2, to, mark) {
  let added = [];
  tr2.doc.nodesBetween(from2, to, (node, pos, parent) => {
    if (!node.isInline)
      return;
    let marks = node.marks;
    if (!mark.isInSet(marks) && parent.type.allowsMarkType(mark.type)) {
      let start2 = Math.max(pos, from2), end = Math.min(pos + node.nodeSize, to);
      pushMarkStep(AddMarkStep, start2, end, mark, added);
    }
  }), added.forEach((s) => tr2.step(s));
}
function removeMark(tr2, from2, to, mark) {
  let matched = [], step = 0;
  tr2.doc.nodesBetween(from2, to, (node, pos) => {
    if (!node.isInline || !node.isAtom)
      return;
    step++;
    let toRemove = null;
    if (mark instanceof MarkType) {
      let set = node.marks, found2;
      for (; found2 = mark.isInSet(set); )
        (toRemove || (toRemove = [])).push(found2), set = found2.removeFromSet(set);
    } else mark ? mark.isInSet(node.marks) && (toRemove = [mark]) : toRemove = node.marks;
    if (toRemove && toRemove.length) {
      let end = Math.min(pos + node.nodeSize, to);
      for (let i = 0; i < toRemove.length; i++) {
        let style2 = toRemove[i], found2;
        for (let j2 = 0; j2 < matched.length; j2++) {
          let m = matched[j2];
          m.step == step - 1 && style2.eq(matched[j2].style) && (found2 = m);
        }
        found2 ? (found2.to = end, found2.step = step) : matched.push({ style: style2, from: Math.max(pos, from2), to: end, step });
      }
    }
  }), matched.forEach((m) => tr2.step(new RemoveMarkStep(m.from, m.to, m.style)));
}
function clearIncompatible(tr2, pos, parentType, match = parentType.contentMatch, clearNewlines = !0) {
  let node = tr2.doc.nodeAt(pos), replSteps = [], cur = pos + 1;
  for (let i = 0; i < node.childCount; i++) {
    let child = node.child(i), end = cur + child.nodeSize, allowed = match.matchType(child.type);
    if (!allowed)
      replSteps.push(new ReplaceStep(cur, end, Slice.empty));
    else {
      match = allowed;
      for (let j2 = 0; j2 < child.marks.length; j2++)
        parentType.allowsMarkType(child.marks[j2].type) || tr2.step(new RemoveMarkStep(cur, end, child.marks[j2]));
      if (clearNewlines && child.isText && parentType.whitespace != "pre") {
        let m, newline = /\r?\n|\r/g, slice2;
        for (; m = newline.exec(child.text); )
          slice2 || (slice2 = new Slice(Fragment.from(parentType.schema.text(" ", parentType.allowedMarks(child.marks))), 0, 0)), replSteps.push(new ReplaceStep(cur + m.index, cur + m.index + m[0].length, slice2));
      }
    }
    cur = end;
  }
  if (!match.validEnd) {
    let fill = match.fillBefore(Fragment.empty, !0);
    tr2.replace(cur, cur, new Slice(fill, 0, 0));
  }
  for (let i = replSteps.length - 1; i >= 0; i--)
    tr2.step(replSteps[i]);
}
function canCut(node, start2, end) {
  return (start2 == 0 || node.canReplace(start2, node.childCount)) && (end == node.childCount || node.canReplace(0, end));
}
function liftTarget(range) {
  let content = range.parent.content.cutByIndex(range.startIndex, range.endIndex);
  for (let depth = range.depth, contentBefore = 0, contentAfter = 0; ; --depth) {
    let node = range.$from.node(depth), index = range.$from.index(depth) + contentBefore, endIndex = range.$to.indexAfter(depth) - contentAfter;
    if (depth < range.depth && node.canReplace(index, endIndex, content))
      return depth;
    if (depth == 0 || node.type.spec.isolating || !canCut(node, index, endIndex))
      break;
    index && (contentBefore = 1), endIndex < node.childCount && (contentAfter = 1);
  }
  return null;
}
function lift(tr2, range, target) {
  let { $from, $to, depth } = range, gapStart = $from.before(depth + 1), gapEnd = $to.after(depth + 1), start2 = gapStart, end = gapEnd, before = Fragment.empty, openStart = 0;
  for (let d = depth, splitting = !1; d > target; d--)
    splitting || $from.index(d) > 0 ? (splitting = !0, before = Fragment.from($from.node(d).copy(before)), openStart++) : start2--;
  let after = Fragment.empty, openEnd = 0;
  for (let d = depth, splitting = !1; d > target; d--)
    splitting || $to.after(d + 1) < $to.end(d) ? (splitting = !0, after = Fragment.from($to.node(d).copy(after)), openEnd++) : end++;
  tr2.step(new ReplaceAroundStep(start2, end, gapStart, gapEnd, new Slice(before.append(after), openStart, openEnd), before.size - openStart, !0));
}
function findWrapping(range, nodeType, attrs = null, innerRange = range) {
  let around = findWrappingOutside(range, nodeType), inner = around && findWrappingInside(innerRange, nodeType);
  return inner ? around.map(withAttrs).concat({ type: nodeType, attrs }).concat(inner.map(withAttrs)) : null;
}
function withAttrs(type) {
  return { type, attrs: null };
}
function findWrappingOutside(range, type) {
  let { parent, startIndex, endIndex } = range, around = parent.contentMatchAt(startIndex).findWrapping(type);
  if (!around)
    return null;
  let outer = around.length ? around[0] : type;
  return parent.canReplaceWith(startIndex, endIndex, outer) ? around : null;
}
function findWrappingInside(range, type) {
  let { parent, startIndex, endIndex } = range, inner = parent.child(startIndex), inside = type.contentMatch.findWrapping(inner.type);
  if (!inside)
    return null;
  let innerMatch = (inside.length ? inside[inside.length - 1] : type).contentMatch;
  for (let i = startIndex; innerMatch && i < endIndex; i++)
    innerMatch = innerMatch.matchType(parent.child(i).type);
  return !innerMatch || !innerMatch.validEnd ? null : inside;
}
function wrap(tr2, range, wrappers) {
  let content = Fragment.empty;
  for (let i = wrappers.length - 1; i >= 0; i--) {
    if (content.size) {
      let match = wrappers[i].type.contentMatch.matchFragment(content);
      if (!match || !match.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    content = Fragment.from(wrappers[i].type.create(wrappers[i].attrs, content));
  }
  let start2 = range.start, end = range.end;
  tr2.step(new ReplaceAroundStep(start2, end, start2, end, new Slice(content, 0, 0), wrappers.length, !0));
}
function setBlockType(tr2, from2, to, type, attrs) {
  if (!type.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let mapFrom = tr2.steps.length;
  tr2.doc.nodesBetween(from2, to, (node, pos) => {
    let attrsHere = typeof attrs == "function" ? attrs(node) : attrs;
    if (node.isTextblock && !node.hasMarkup(type, attrsHere) && canChangeType(tr2.doc, tr2.mapping.slice(mapFrom).map(pos), type)) {
      let convertNewlines = null;
      if (type.schema.linebreakReplacement) {
        let pre = type.whitespace == "pre", supportLinebreak = !!type.contentMatch.matchType(type.schema.linebreakReplacement);
        pre && !supportLinebreak ? convertNewlines = !1 : !pre && supportLinebreak && (convertNewlines = !0);
      }
      convertNewlines === !1 && replaceLinebreaks(tr2, node, pos, mapFrom), clearIncompatible(tr2, tr2.mapping.slice(mapFrom).map(pos, 1), type, void 0, convertNewlines === null);
      let mapping = tr2.mapping.slice(mapFrom), startM = mapping.map(pos, 1), endM = mapping.map(pos + node.nodeSize, 1);
      return tr2.step(new ReplaceAroundStep(startM, endM, startM + 1, endM - 1, new Slice(Fragment.from(type.create(attrsHere, null, node.marks)), 0, 0), 1, !0)), convertNewlines === !0 && replaceNewlines(tr2, node, pos, mapFrom), !1;
    }
  });
}
function replaceNewlines(tr2, node, pos, mapFrom) {
  node.forEach((child, offset) => {
    if (child.isText) {
      let m, newline = /\r?\n|\r/g;
      for (; m = newline.exec(child.text); ) {
        let start2 = tr2.mapping.slice(mapFrom).map(pos + 1 + offset + m.index);
        tr2.replaceWith(start2, start2 + 1, node.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function replaceLinebreaks(tr2, node, pos, mapFrom) {
  node.forEach((child, offset) => {
    if (child.type == child.type.schema.linebreakReplacement) {
      let start2 = tr2.mapping.slice(mapFrom).map(pos + 1 + offset);
      tr2.replaceWith(start2, start2 + 1, node.type.schema.text(`
`));
    }
  });
}
function canChangeType(doc3, pos, type) {
  let $pos = doc3.resolve(pos), index = $pos.index();
  return $pos.parent.canReplaceWith(index, index + 1, type);
}
function setNodeMarkup(tr2, pos, type, attrs, marks) {
  let node = tr2.doc.nodeAt(pos);
  if (!node)
    throw new RangeError("No node at given position");
  type || (type = node.type);
  let newNode = type.create(attrs, null, marks || node.marks);
  if (node.isLeaf)
    return tr2.replaceWith(pos, pos + node.nodeSize, newNode);
  if (!type.validContent(node.content))
    throw new RangeError("Invalid content for node type " + type.name);
  tr2.step(new ReplaceAroundStep(pos, pos + node.nodeSize, pos + 1, pos + node.nodeSize - 1, new Slice(Fragment.from(newNode), 0, 0), 1, !0));
}
function canSplit(doc3, pos, depth = 1, typesAfter) {
  let $pos = doc3.resolve(pos), base2 = $pos.depth - depth, innerType = typesAfter && typesAfter[typesAfter.length - 1] || $pos.parent;
  if (base2 < 0 || $pos.parent.type.spec.isolating || !$pos.parent.canReplace($pos.index(), $pos.parent.childCount) || !innerType.type.validContent($pos.parent.content.cutByIndex($pos.index(), $pos.parent.childCount)))
    return !1;
  for (let d = $pos.depth - 1, i = depth - 2; d > base2; d--, i--) {
    let node = $pos.node(d), index2 = $pos.index(d);
    if (node.type.spec.isolating)
      return !1;
    let rest = node.content.cutByIndex(index2, node.childCount), overrideChild = typesAfter && typesAfter[i + 1];
    overrideChild && (rest = rest.replaceChild(0, overrideChild.type.create(overrideChild.attrs)));
    let after = typesAfter && typesAfter[i] || node;
    if (!node.canReplace(index2 + 1, node.childCount) || !after.type.validContent(rest))
      return !1;
  }
  let index = $pos.indexAfter(base2), baseType = typesAfter && typesAfter[0];
  return $pos.node(base2).canReplaceWith(index, index, baseType ? baseType.type : $pos.node(base2 + 1).type);
}
function split(tr2, pos, depth = 1, typesAfter) {
  let $pos = tr2.doc.resolve(pos), before = Fragment.empty, after = Fragment.empty;
  for (let d = $pos.depth, e = $pos.depth - depth, i = depth - 1; d > e; d--, i--) {
    before = Fragment.from($pos.node(d).copy(before));
    let typeAfter = typesAfter && typesAfter[i];
    after = Fragment.from(typeAfter ? typeAfter.type.create(typeAfter.attrs, after) : $pos.node(d).copy(after));
  }
  tr2.step(new ReplaceStep(pos, pos, new Slice(before.append(after), depth, depth), !0));
}
function canJoin(doc3, pos) {
  let $pos = doc3.resolve(pos), index = $pos.index();
  return joinable2($pos.nodeBefore, $pos.nodeAfter) && $pos.parent.canReplace(index, index + 1);
}
function canAppendWithSubstitutedLinebreaks(a, b) {
  b.content.size || a.type.compatibleContent(b.type);
  let match = a.contentMatchAt(a.childCount), { linebreakReplacement } = a.type.schema;
  for (let i = 0; i < b.childCount; i++) {
    let child = b.child(i), type = child.type == linebreakReplacement ? a.type.schema.nodes.text : child.type;
    if (match = match.matchType(type), !match || !a.type.allowsMarks(child.marks))
      return !1;
  }
  return match.validEnd;
}
function joinable2(a, b) {
  return !!(a && b && !a.isLeaf && canAppendWithSubstitutedLinebreaks(a, b));
}
function joinPoint(doc3, pos, dir = -1) {
  let $pos = doc3.resolve(pos);
  for (let d = $pos.depth; ; d--) {
    let before, after, index = $pos.index(d);
    if (d == $pos.depth ? (before = $pos.nodeBefore, after = $pos.nodeAfter) : dir > 0 ? (before = $pos.node(d + 1), index++, after = $pos.node(d).maybeChild(index)) : (before = $pos.node(d).maybeChild(index - 1), after = $pos.node(d + 1)), before && !before.isTextblock && joinable2(before, after) && $pos.node(d).canReplace(index, index + 1))
      return pos;
    if (d == 0)
      break;
    pos = dir < 0 ? $pos.before(d) : $pos.after(d);
  }
}
function join(tr2, pos, depth) {
  let convertNewlines = null, { linebreakReplacement } = tr2.doc.type.schema, $before = tr2.doc.resolve(pos - depth), beforeType = $before.node().type;
  if (linebreakReplacement && beforeType.inlineContent) {
    let pre = beforeType.whitespace == "pre", supportLinebreak = !!beforeType.contentMatch.matchType(linebreakReplacement);
    pre && !supportLinebreak ? convertNewlines = !1 : !pre && supportLinebreak && (convertNewlines = !0);
  }
  let mapFrom = tr2.steps.length;
  if (convertNewlines === !1) {
    let $after = tr2.doc.resolve(pos + depth);
    replaceLinebreaks(tr2, $after.node(), $after.before(), mapFrom);
  }
  beforeType.inlineContent && clearIncompatible(tr2, pos + depth - 1, beforeType, $before.node().contentMatchAt($before.index()), convertNewlines == null);
  let mapping = tr2.mapping.slice(mapFrom), start2 = mapping.map(pos - depth);
  if (tr2.step(new ReplaceStep(start2, mapping.map(pos + depth, -1), Slice.empty, !0)), convertNewlines === !0) {
    let $full = tr2.doc.resolve(start2);
    replaceNewlines(tr2, $full.node(), $full.before(), tr2.steps.length);
  }
  return tr2;
}
function insertPoint(doc3, pos, nodeType) {
  let $pos = doc3.resolve(pos);
  if ($pos.parent.canReplaceWith($pos.index(), $pos.index(), nodeType))
    return pos;
  if ($pos.parentOffset == 0)
    for (let d = $pos.depth - 1; d >= 0; d--) {
      let index = $pos.index(d);
      if ($pos.node(d).canReplaceWith(index, index, nodeType))
        return $pos.before(d + 1);
      if (index > 0)
        return null;
    }
  if ($pos.parentOffset == $pos.parent.content.size)
    for (let d = $pos.depth - 1; d >= 0; d--) {
      let index = $pos.indexAfter(d);
      if ($pos.node(d).canReplaceWith(index, index, nodeType))
        return $pos.after(d + 1);
      if (index < $pos.node(d).childCount)
        return null;
    }
  return null;
}
function dropPoint(doc3, pos, slice2) {
  let $pos = doc3.resolve(pos);
  if (!slice2.content.size)
    return pos;
  let content = slice2.content;
  for (let i = 0; i < slice2.openStart; i++)
    content = content.firstChild.content;
  for (let pass = 1; pass <= (slice2.openStart == 0 && slice2.size ? 2 : 1); pass++)
    for (let d = $pos.depth; d >= 0; d--) {
      let bias = d == $pos.depth ? 0 : $pos.pos <= ($pos.start(d + 1) + $pos.end(d + 1)) / 2 ? -1 : 1;
      for (let attempt = 0; attempt < 2; attempt++) {
        if (attempt) {
          if (!bias)
            break;
          bias = -bias;
        }
        let insertPos = $pos.index(d) + (bias > 0 ? 1 : 0), parent = $pos.node(d), fits = !1;
        if (pass == 1)
          fits = parent.canReplace(insertPos, insertPos, content);
        else {
          let wrapping = parent.contentMatchAt(insertPos).findWrapping(content.firstChild.type);
          fits = wrapping && parent.canReplaceWith(insertPos, insertPos, wrapping[0]);
        }
        if (fits)
          return bias == 0 ? $pos.pos : bias < 0 ? $pos.before(d + 1) : $pos.after(d + 1);
      }
    }
  return null;
}
function replaceStep(doc3, from2, to = from2, slice2 = Slice.empty) {
  if (from2 == to && !slice2.size)
    return null;
  let $from = doc3.resolve(from2), $to = doc3.resolve(to);
  return fitsTrivially($from, $to, slice2) ? new ReplaceStep(from2, to, slice2) : new Fitter($from, $to, slice2).fit();
}
function fitsTrivially($from, $to, slice2) {
  return !slice2.openStart && !slice2.openEnd && $from.start() == $to.start() && $from.parent.canReplace($from.index(), $to.index(), slice2.content);
}
var Fitter = class {
  constructor($from, $to, unplaced) {
    this.$from = $from, this.$to = $to, this.unplaced = unplaced, this.frontier = [], this.placed = Fragment.empty;
    for (let i = 0; i <= $from.depth; i++) {
      let node = $from.node(i);
      this.frontier.push({
        type: node.type,
        match: node.contentMatchAt($from.indexAfter(i))
      });
    }
    for (let i = $from.depth; i > 0; i--)
      this.placed = Fragment.from($from.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let fit = this.findFittable();
      fit ? this.placeNodes(fit) : this.openMore() || this.dropNode();
    }
    let moveInline = this.mustMoveInline(), placedSize = this.placed.size - this.depth - this.$from.depth, $from = this.$from, $to = this.close(moveInline < 0 ? this.$to : $from.doc.resolve(moveInline));
    if (!$to)
      return null;
    let content = this.placed, openStart = $from.depth, openEnd = $to.depth;
    for (; openStart && openEnd && content.childCount == 1; )
      content = content.firstChild.content, openStart--, openEnd--;
    let slice2 = new Slice(content, openStart, openEnd);
    return moveInline > -1 ? new ReplaceAroundStep($from.pos, moveInline, this.$to.pos, this.$to.end(), slice2, placedSize) : slice2.size || $from.pos != this.$to.pos ? new ReplaceStep($from.pos, $to.pos, slice2) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let startDepth = this.unplaced.openStart;
    for (let cur = this.unplaced.content, d = 0, openEnd = this.unplaced.openEnd; d < startDepth; d++) {
      let node = cur.firstChild;
      if (cur.childCount > 1 && (openEnd = 0), node.type.spec.isolating && openEnd <= d) {
        startDepth = d;
        break;
      }
      cur = node.content;
    }
    for (let pass = 1; pass <= 2; pass++)
      for (let sliceDepth = pass == 1 ? startDepth : this.unplaced.openStart; sliceDepth >= 0; sliceDepth--) {
        let fragment, parent = null;
        sliceDepth ? (parent = contentAt(this.unplaced.content, sliceDepth - 1).firstChild, fragment = parent.content) : fragment = this.unplaced.content;
        let first2 = fragment.firstChild;
        for (let frontierDepth = this.depth; frontierDepth >= 0; frontierDepth--) {
          let { type, match } = this.frontier[frontierDepth], wrap2, inject = null;
          if (pass == 1 && (first2 ? match.matchType(first2.type) || (inject = match.fillBefore(Fragment.from(first2), !1)) : parent && type.compatibleContent(parent.type)))
            return { sliceDepth, frontierDepth, parent, inject };
          if (pass == 2 && first2 && (wrap2 = match.findWrapping(first2.type)))
            return { sliceDepth, frontierDepth, parent, wrap: wrap2 };
          if (parent && match.matchType(parent.type))
            break;
        }
      }
  }
  openMore() {
    let { content, openStart, openEnd } = this.unplaced;
    return maxOpen(content, -1) <= openStart ? !1 : (this.unplaced.size > 1 && maxOpen(content, 1) > openEnd && openEnd++, this.unplaced = new Slice(content, openStart + 1, openEnd), !0);
  }
  dropNode() {
    let { content, openStart, openEnd } = this.unplaced, inner = contentAt(content, openStart);
    if (inner.childCount <= 1 && openStart > 0) {
      let openAtEnd = content.size - openStart <= openStart + inner.size;
      this.unplaced = new Slice(dropFromFragment(content, openStart - 1, 1), openStart - 1, openAtEnd ? openStart - 1 : openEnd);
    } else
      this.unplaced = new Slice(dropFromFragment(content, openStart, 1), openStart, openEnd);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth, frontierDepth, parent, inject, wrap: wrap2 }) {
    for (; this.depth > frontierDepth; )
      this.closeFrontierNode();
    if (wrap2)
      for (let i = 0; i < wrap2.length; i++)
        this.openFrontierNode(wrap2[i]);
    let slice2 = this.unplaced, fragment = parent ? parent.content : slice2.content, openStart = slice2.openStart - sliceDepth, taken = 0, add = [], { match, type } = this.frontier[frontierDepth];
    if (inject) {
      for (let i = 0; i < inject.childCount; i++)
        add.push(inject.child(i));
      match = match.matchFragment(inject);
    }
    let openEndCount = fragment.size + sliceDepth - (slice2.content.size - slice2.openEnd);
    for (; taken < fragment.childCount; ) {
      let next = fragment.child(taken), matches2 = match.matchType(next.type);
      if (!matches2)
        break;
      taken++, (taken > 1 || openStart == 0 || next.content.size) && (match = matches2, add.push(closeNodeStart(next.mark(type.allowedMarks(next.marks)), taken == 1 ? openStart : 0, taken == fragment.childCount ? openEndCount : -1)));
    }
    let toEnd = taken == fragment.childCount;
    toEnd || (openEndCount = -1), this.placed = addToFragment(this.placed, frontierDepth, Fragment.from(add)), this.frontier[frontierDepth].match = match, toEnd && openEndCount < 0 && parent && parent.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let i = 0, cur = add[add.length - 1]; cur && i < openEndCount; i++)
      this.frontier.push({ type: cur.type, match: cur.contentMatchAt(cur.childCount) }), cur = cur.lastChild;
    this.unplaced = toEnd ? sliceDepth == 0 ? Slice.empty : new Slice(dropFromFragment(slice2.content, sliceDepth - 1, 1), sliceDepth - 1, openEndCount < 0 ? slice2.openEnd : sliceDepth - 1) : new Slice(dropFromFragment(slice2.content, sliceDepth, taken), sliceDepth, slice2.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let top = this.frontier[this.depth], level;
    if (!top.type.isTextblock || !contentAfterFits(this.$to, this.$to.depth, top.type, top.match, !1) || this.$to.depth == this.depth && (level = this.findCloseLevel(this.$to)) && level.depth == this.depth)
      return -1;
    let { depth } = this.$to, after = this.$to.after(depth);
    for (; depth > 1 && after == this.$to.end(--depth); )
      ++after;
    return after;
  }
  findCloseLevel($to) {
    scan: for (let i = Math.min(this.depth, $to.depth); i >= 0; i--) {
      let { match, type } = this.frontier[i], dropInner = i < $to.depth && $to.end(i + 1) == $to.pos + ($to.depth - (i + 1)), fit = contentAfterFits($to, i, type, match, dropInner);
      if (fit) {
        for (let d = i - 1; d >= 0; d--) {
          let { match: match2, type: type2 } = this.frontier[d], matches2 = contentAfterFits($to, d, type2, match2, !0);
          if (!matches2 || matches2.childCount)
            continue scan;
        }
        return { depth: i, fit, move: dropInner ? $to.doc.resolve($to.after(i + 1)) : $to };
      }
    }
  }
  close($to) {
    let close2 = this.findCloseLevel($to);
    if (!close2)
      return null;
    for (; this.depth > close2.depth; )
      this.closeFrontierNode();
    close2.fit.childCount && (this.placed = addToFragment(this.placed, close2.depth, close2.fit)), $to = close2.move;
    for (let d = close2.depth + 1; d <= $to.depth; d++) {
      let node = $to.node(d), add = node.type.contentMatch.fillBefore(node.content, !0, $to.index(d));
      this.openFrontierNode(node.type, node.attrs, add);
    }
    return $to;
  }
  openFrontierNode(type, attrs = null, content) {
    let top = this.frontier[this.depth];
    top.match = top.match.matchType(type), this.placed = addToFragment(this.placed, this.depth, Fragment.from(type.create(attrs, content))), this.frontier.push({ type, match: type.contentMatch });
  }
  closeFrontierNode() {
    let add = this.frontier.pop().match.fillBefore(Fragment.empty, !0);
    add.childCount && (this.placed = addToFragment(this.placed, this.frontier.length, add));
  }
};
function dropFromFragment(fragment, depth, count) {
  return depth == 0 ? fragment.cutByIndex(count, fragment.childCount) : fragment.replaceChild(0, fragment.firstChild.copy(dropFromFragment(fragment.firstChild.content, depth - 1, count)));
}
function addToFragment(fragment, depth, content) {
  return depth == 0 ? fragment.append(content) : fragment.replaceChild(fragment.childCount - 1, fragment.lastChild.copy(addToFragment(fragment.lastChild.content, depth - 1, content)));
}
function contentAt(fragment, depth) {
  for (let i = 0; i < depth; i++)
    fragment = fragment.firstChild.content;
  return fragment;
}
function closeNodeStart(node, openStart, openEnd) {
  if (openStart <= 0)
    return node;
  let frag = node.content;
  return openStart > 1 && (frag = frag.replaceChild(0, closeNodeStart(frag.firstChild, openStart - 1, frag.childCount == 1 ? openEnd - 1 : 0))), openStart > 0 && (frag = node.type.contentMatch.fillBefore(frag).append(frag), openEnd <= 0 && (frag = frag.append(node.type.contentMatch.matchFragment(frag).fillBefore(Fragment.empty, !0)))), node.copy(frag);
}
function contentAfterFits($to, depth, type, match, open) {
  let node = $to.node(depth), index = open ? $to.indexAfter(depth) : $to.index(depth);
  if (index == node.childCount && !type.compatibleContent(node.type))
    return null;
  let fit = match.fillBefore(node.content, !0, index);
  return fit && !invalidMarks(type, node.content, index) ? fit : null;
}
function invalidMarks(type, fragment, start2) {
  for (let i = start2; i < fragment.childCount; i++)
    if (!type.allowsMarks(fragment.child(i).marks))
      return !0;
  return !1;
}
function definesContent(type) {
  return type.spec.defining || type.spec.definingForContent;
}
function maxOpen(frag, side) {
  for (let count = 0; ; count++) {
    let ch = side < 0 ? frag.firstChild : frag.lastChild;
    if (!ch || ch.isAtom)
      return count;
    frag = ch.content;
  }
}
function replaceRange(tr2, from2, to, slice2) {
  if (!slice2.size)
    return tr2.deleteRange(from2, to);
  let $from = tr2.doc.resolve(from2), $to = tr2.doc.resolve(to);
  if (fitsTrivially($from, $to, slice2))
    return tr2.step(new ReplaceStep(from2, to, slice2));
  let targetDepths = coveredDepths($from, $to);
  targetDepths[targetDepths.length - 1] == 0 && targetDepths.pop();
  let preferredTarget = -($from.depth + 1);
  targetDepths.unshift(preferredTarget);
  for (let d = $from.depth, pos = $from.pos - 1; d > 0; d--, pos--) {
    let spec = $from.node(d).type.spec;
    if (spec.defining || spec.definingAsContext || spec.isolating)
      break;
    targetDepths.indexOf(d) > -1 ? preferredTarget = d : $from.before(d) == pos && targetDepths.splice(1, 0, -d);
  }
  let preferredTargetIndex = targetDepths.indexOf(preferredTarget), leftNodes = [], preferredDepth = slice2.openStart;
  for (let content = slice2.content, i = 0; ; i++) {
    let node = content.firstChild;
    if (leftNodes.push(node), i == slice2.openStart)
      break;
    content = node.content;
  }
  for (let d = preferredDepth - 1; d >= 0; d--) {
    let leftNode = leftNodes[d], def = definesContent(leftNode.type);
    if (def && !leftNode.sameMarkup($from.node(Math.abs(preferredTarget) - 1)))
      preferredDepth = d;
    else if (def || !leftNode.type.isTextblock)
      break;
  }
  for (let j2 = slice2.openStart; j2 >= 0; j2--) {
    let openDepth = (j2 + preferredDepth + 1) % (slice2.openStart + 1), insert = leftNodes[openDepth];
    if (insert)
      for (let i = 0; i < targetDepths.length; i++) {
        let targetDepth = targetDepths[(i + preferredTargetIndex) % targetDepths.length], expand = !0;
        targetDepth < 0 && (expand = !1, targetDepth = -targetDepth);
        let parent = $from.node(targetDepth - 1), index = $from.index(targetDepth - 1);
        if (parent.canReplaceWith(index, index, insert.type, insert.marks))
          return tr2.replace($from.before(targetDepth), expand ? $to.after(targetDepth) : to, new Slice(closeFragment(slice2.content, 0, slice2.openStart, openDepth), openDepth, slice2.openEnd));
      }
  }
  let startSteps = tr2.steps.length;
  for (let i = targetDepths.length - 1; i >= 0 && (tr2.replace(from2, to, slice2), !(tr2.steps.length > startSteps)); i--) {
    let depth = targetDepths[i];
    depth < 0 || (from2 = $from.before(depth), to = $to.after(depth));
  }
}
function closeFragment(fragment, depth, oldOpen, newOpen, parent) {
  if (depth < oldOpen) {
    let first2 = fragment.firstChild;
    fragment = fragment.replaceChild(0, first2.copy(closeFragment(first2.content, depth + 1, oldOpen, newOpen, first2)));
  }
  if (depth > newOpen) {
    let match = parent.contentMatchAt(0), start2 = match.fillBefore(fragment).append(fragment);
    fragment = start2.append(match.matchFragment(start2).fillBefore(Fragment.empty, !0));
  }
  return fragment;
}
function replaceRangeWith(tr2, from2, to, node) {
  if (!node.isInline && from2 == to && tr2.doc.resolve(from2).parent.content.size) {
    let point = insertPoint(tr2.doc, from2, node.type);
    point != null && (from2 = to = point);
  }
  tr2.replaceRange(from2, to, new Slice(Fragment.from(node), 0, 0));
}
function deleteRange(tr2, from2, to) {
  let $from = tr2.doc.resolve(from2), $to = tr2.doc.resolve(to);
  if ($from.parent.isTextblock && $to.parent.isTextblock && $from.start() != $to.start() && $from.parentOffset == 0 && $to.parentOffset == 0) {
    let shared = $from.sharedDepth(to), isolated = !1;
    for (let d = $from.depth; d > shared; d--)
      $from.node(d).type.spec.isolating && (isolated = !0);
    for (let d = $to.depth; d > shared; d--)
      $to.node(d).type.spec.isolating && (isolated = !0);
    if (!isolated) {
      for (let d = $from.depth; d > 0 && from2 == $from.start(d); d--)
        from2 = $from.before(d);
      for (let d = $to.depth; d > 0 && to == $to.start(d); d--)
        to = $to.before(d);
      $from = tr2.doc.resolve(from2), $to = tr2.doc.resolve(to);
    }
  }
  let covered = coveredDepths($from, $to);
  for (let i = 0; i < covered.length; i++) {
    let depth = covered[i], last = i == covered.length - 1;
    if (last && depth == 0 || $from.node(depth).type.contentMatch.validEnd)
      return tr2.delete($from.start(depth), $to.end(depth));
    if (depth > 0 && (last || $from.node(depth - 1).canReplace($from.index(depth - 1), $to.indexAfter(depth - 1))))
      return tr2.delete($from.before(depth), $to.after(depth));
  }
  for (let d = 1; d <= $from.depth && d <= $to.depth; d++)
    if (from2 - $from.start(d) == $from.depth - d && to > $from.end(d) && $to.end(d) - to != $to.depth - d && $from.start(d - 1) == $to.start(d - 1) && $from.node(d - 1).canReplace($from.index(d - 1), $to.index(d - 1)))
      return tr2.delete($from.before(d), to);
  tr2.delete(from2, to);
}
function coveredDepths($from, $to) {
  let result = [], minDepth = Math.min($from.depth, $to.depth);
  for (let d = minDepth; d >= 0; d--) {
    let start2 = $from.start(d);
    if (start2 < $from.pos - ($from.depth - d) || $to.end(d) > $to.pos + ($to.depth - d) || $from.node(d).type.spec.isolating || $to.node(d).type.spec.isolating)
      break;
    (start2 == $to.start(d) || d == $from.depth && d == $to.depth && $from.parent.inlineContent && $to.parent.inlineContent && d && $to.start(d - 1) == start2 - 1) && result.push(d);
  }
  return result;
}
var AttrStep = class _AttrStep extends Step {
  /**
  Construct an attribute step.
  */
  constructor(pos, attr, value) {
    super(), this.pos = pos, this.attr = attr, this.value = value;
  }
  apply(doc3) {
    let node = doc3.nodeAt(this.pos);
    if (!node)
      return StepResult.fail("No node at attribute step's position");
    let attrs = /* @__PURE__ */ Object.create(null);
    for (let name in node.attrs)
      attrs[name] = node.attrs[name];
    attrs[this.attr] = this.value;
    let updated = node.type.create(attrs, null, node.marks);
    return StepResult.fromReplace(doc3, this.pos, this.pos + 1, new Slice(Fragment.from(updated), 0, node.isLeaf ? 0 : 1));
  }
  getMap() {
    return StepMap.empty;
  }
  invert(doc3) {
    return new _AttrStep(this.pos, this.attr, doc3.nodeAt(this.pos).attrs[this.attr]);
  }
  map(mapping) {
    let pos = mapping.mapResult(this.pos, 1);
    return pos.deletedAfter ? null : new _AttrStep(pos.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(schema, json) {
    if (typeof json.pos != "number" || typeof json.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new _AttrStep(json.pos, json.attr, json.value);
  }
};
Step.jsonID("attr", AttrStep);
var DocAttrStep = class _DocAttrStep extends Step {
  /**
  Construct an attribute step.
  */
  constructor(attr, value) {
    super(), this.attr = attr, this.value = value;
  }
  apply(doc3) {
    let attrs = /* @__PURE__ */ Object.create(null);
    for (let name in doc3.attrs)
      attrs[name] = doc3.attrs[name];
    attrs[this.attr] = this.value;
    let updated = doc3.type.create(attrs, doc3.content, doc3.marks);
    return StepResult.ok(updated);
  }
  getMap() {
    return StepMap.empty;
  }
  invert(doc3) {
    return new _DocAttrStep(this.attr, doc3.attrs[this.attr]);
  }
  map(mapping) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(schema, json) {
    if (typeof json.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new _DocAttrStep(json.attr, json.value);
  }
};
Step.jsonID("docAttr", DocAttrStep);
var TransformError = class extends Error {
};
TransformError = function TransformError2(message) {
  let err = Error.call(this, message);
  return err.__proto__ = TransformError2.prototype, err;
};
TransformError.prototype = Object.create(Error.prototype);
TransformError.prototype.constructor = TransformError;
TransformError.prototype.name = "TransformError";
var Transform = class {
  /**
  Create a transform that starts with the given document.
  */
  constructor(doc3) {
    this.doc = doc3, this.steps = [], this.docs = [], this.mapping = new Mapping();
  }
  /**
  The starting document.
  */
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  /**
  Apply a new step in this transform, saving the result. Throws an
  error when the step fails.
  */
  step(step) {
    let result = this.maybeStep(step);
    if (result.failed)
      throw new TransformError(result.failed);
    return this;
  }
  /**
  Try to apply a step in this transformation, ignoring it if it
  fails. Returns the step result.
  */
  maybeStep(step) {
    let result = step.apply(this.doc);
    return result.failed || this.addStep(step, result.doc), result;
  }
  /**
  True when the document has been changed (when there are any
  steps).
  */
  get docChanged() {
    return this.steps.length > 0;
  }
  /**
  Return a single range, in post-transform document positions,
  that covers all content changed by this transform. Returns null
  if no replacements are made. Note that this will ignore changes
  that add/remove marks without replacing the underlying content.
  */
  changedRange() {
    let from2 = 1e9, to = -1e9;
    for (let i = 0; i < this.mapping.maps.length; i++) {
      let map2 = this.mapping.maps[i];
      i && (from2 = map2.map(from2, 1), to = map2.map(to, -1)), map2.forEach((_f, _t2, fromB, toB) => {
        from2 = Math.min(from2, fromB), to = Math.max(to, toB);
      });
    }
    return from2 == 1e9 ? null : { from: from2, to };
  }
  /**
  @internal
  */
  addStep(step, doc3) {
    this.docs.push(this.doc), this.steps.push(step), this.mapping.appendMap(step.getMap()), this.doc = doc3;
  }
  /**
  Replace the part of the document between `from` and `to` with the
  given `slice`.
  */
  replace(from2, to = from2, slice2 = Slice.empty) {
    let step = replaceStep(this.doc, from2, to, slice2);
    return step && this.step(step), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(from2, to, content) {
    return this.replace(from2, to, new Slice(Fragment.from(content), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(from2, to) {
    return this.replace(from2, to, Slice.empty);
  }
  /**
  Insert the given content at the given position.
  */
  insert(pos, content) {
    return this.replaceWith(pos, pos, content);
  }
  /**
  Replace a range of the document with a given slice, using
  `from`, `to`, and the slice's
  [`openStart`](https://prosemirror.net/docs/ref/#model.Slice.openStart) property as hints, rather
  than fixed start and end points. This method may grow the
  replaced area or close open nodes in the slice in order to get a
  fit that is more in line with WYSIWYG expectations, by dropping
  fully covered parent nodes of the replaced region when they are
  marked [non-defining as
  context](https://prosemirror.net/docs/ref/#model.NodeSpec.definingAsContext), or including an
  open parent node from the slice that _is_ marked as [defining
  its content](https://prosemirror.net/docs/ref/#model.NodeSpec.definingForContent).
  
  This is the method, for example, to handle paste. The similar
  [`replace`](https://prosemirror.net/docs/ref/#transform.Transform.replace) method is a more
  primitive tool which will _not_ move the start and end of its given
  range, and is useful in situations where you need more precise
  control over what happens.
  */
  replaceRange(from2, to, slice2) {
    return replaceRange(this, from2, to, slice2), this;
  }
  /**
  Replace the given range with a node, but use `from` and `to` as
  hints, rather than precise positions. When from and to are the same
  and are at the start or end of a parent node in which the given
  node doesn't fit, this method may _move_ them out towards a parent
  that does allow the given node to be placed. When the given range
  completely covers a parent node, this method may completely replace
  that parent node.
  */
  replaceRangeWith(from2, to, node) {
    return replaceRangeWith(this, from2, to, node), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(from2, to) {
    return deleteRange(this, from2, to), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(range, target) {
    return lift(this, range, target), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(pos, depth = 1) {
    return join(this, pos, depth), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(range, wrappers) {
    return wrap(this, range, wrappers), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(from2, to = from2, type, attrs = null) {
    return setBlockType(this, from2, to, type, attrs), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(pos, type, attrs = null, marks) {
    return setNodeMarkup(this, pos, type, attrs, marks), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(pos, attr, value) {
    return this.step(new AttrStep(pos, attr, value)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(attr, value) {
    return this.step(new DocAttrStep(attr, value)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(pos, mark) {
    return this.step(new AddNodeMarkStep(pos, mark)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(pos, mark) {
    let node = this.doc.nodeAt(pos);
    if (!node)
      throw new RangeError("No node at position " + pos);
    if (mark instanceof Mark)
      mark.isInSet(node.marks) && this.step(new RemoveNodeMarkStep(pos, mark));
    else {
      let set = node.marks, found2, steps = [];
      for (; found2 = mark.isInSet(set); )
        steps.push(new RemoveNodeMarkStep(pos, found2)), set = found2.removeFromSet(set);
      for (let i = steps.length - 1; i >= 0; i--)
        this.step(steps[i]);
    }
    return this;
  }
  /**
  Split the node at the given position, and optionally, if `depth` is
  greater than one, any number of nodes above that. By default, the
  parts split off will inherit the node type of the original node.
  This can be changed by passing an array of types and attributes to
  use after the split (with the outermost nodes coming first).
  */
  split(pos, depth = 1, typesAfter) {
    return split(this, pos, depth, typesAfter), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(from2, to, mark) {
    return addMark(this, from2, to, mark), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(from2, to, mark) {
    return removeMark(this, from2, to, mark), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(pos, parentType, match) {
    return clearIncompatible(this, pos, parentType, match), this;
  }
};

// node_modules/prosemirror-state/dist/index.js
var classesById = /* @__PURE__ */ Object.create(null), Selection = class {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor($anchor, $head, ranges) {
    this.$anchor = $anchor, this.$head = $head, this.ranges = ranges || [new SelectionRange($anchor.min($head), $anchor.max($head))];
  }
  /**
  The selection's anchor, as an unresolved position.
  */
  get anchor() {
    return this.$anchor.pos;
  }
  /**
  The selection's head.
  */
  get head() {
    return this.$head.pos;
  }
  /**
  The lower bound of the selection's main range.
  */
  get from() {
    return this.$from.pos;
  }
  /**
  The upper bound of the selection's main range.
  */
  get to() {
    return this.$to.pos;
  }
  /**
  The resolved lower  bound of the selection's main range.
  */
  get $from() {
    return this.ranges[0].$from;
  }
  /**
  The resolved upper bound of the selection's main range.
  */
  get $to() {
    return this.ranges[0].$to;
  }
  /**
  Indicates whether the selection contains any content.
  */
  get empty() {
    let ranges = this.ranges;
    for (let i = 0; i < ranges.length; i++)
      if (ranges[i].$from.pos != ranges[i].$to.pos)
        return !1;
    return !0;
  }
  /**
  Get the content of this selection as a slice.
  */
  content() {
    return this.$from.doc.slice(this.from, this.to, !0);
  }
  /**
  Replace the selection with a slice or, if no slice is given,
  delete the selection. Will append to the given transaction.
  */
  replace(tr2, content = Slice.empty) {
    let lastNode = content.content.lastChild, lastParent = null;
    for (let i = 0; i < content.openEnd; i++)
      lastParent = lastNode, lastNode = lastNode.lastChild;
    let mapFrom = tr2.steps.length, ranges = this.ranges;
    for (let i = 0; i < ranges.length; i++) {
      let { $from, $to } = ranges[i], mapping = tr2.mapping.slice(mapFrom);
      tr2.replaceRange(mapping.map($from.pos), mapping.map($to.pos), i ? Slice.empty : content), i == 0 && selectionToInsertionEnd(tr2, mapFrom, (lastNode ? lastNode.isInline : lastParent && lastParent.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(tr2, node) {
    let mapFrom = tr2.steps.length, ranges = this.ranges;
    for (let i = 0; i < ranges.length; i++) {
      let { $from, $to } = ranges[i], mapping = tr2.mapping.slice(mapFrom), from2 = mapping.map($from.pos), to = mapping.map($to.pos);
      i ? tr2.deleteRange(from2, to) : (tr2.replaceRangeWith(from2, to, node), selectionToInsertionEnd(tr2, mapFrom, node.isInline ? -1 : 1));
    }
  }
  /**
  Find a valid cursor or leaf node selection starting at the given
  position and searching back if `dir` is negative, and forward if
  positive. When `textOnly` is true, only consider cursor
  selections. Will return null when no valid selection position is
  found.
  */
  static findFrom($pos, dir, textOnly = !1) {
    let inner = $pos.parent.inlineContent ? new TextSelection($pos) : findSelectionIn($pos.node(0), $pos.parent, $pos.pos, $pos.index(), dir, textOnly);
    if (inner)
      return inner;
    for (let depth = $pos.depth - 1; depth >= 0; depth--) {
      let found2 = dir < 0 ? findSelectionIn($pos.node(0), $pos.node(depth), $pos.before(depth + 1), $pos.index(depth), dir, textOnly) : findSelectionIn($pos.node(0), $pos.node(depth), $pos.after(depth + 1), $pos.index(depth) + 1, dir, textOnly);
      if (found2)
        return found2;
    }
    return null;
  }
  /**
  Find a valid cursor or leaf node selection near the given
  position. Searches forward first by default, but if `bias` is
  negative, it will search backwards first.
  */
  static near($pos, bias = 1) {
    return this.findFrom($pos, bias) || this.findFrom($pos, -bias) || new AllSelection($pos.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(doc3) {
    return findSelectionIn(doc3, doc3, 0, 0, 1) || new AllSelection(doc3);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(doc3) {
    return findSelectionIn(doc3, doc3, doc3.content.size, doc3.childCount, -1) || new AllSelection(doc3);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(doc3, json) {
    if (!json || !json.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let cls = classesById[json.type];
    if (!cls)
      throw new RangeError(`No selection type ${json.type} defined`);
    return cls.fromJSON(doc3, json);
  }
  /**
  To be able to deserialize selections from JSON, custom selection
  classes must register themselves with an ID string, so that they
  can be disambiguated. Try to pick something that's unlikely to
  clash with classes from other modules.
  */
  static jsonID(id, selectionClass) {
    if (id in classesById)
      throw new RangeError("Duplicate use of selection JSON ID " + id);
    return classesById[id] = selectionClass, selectionClass.prototype.jsonID = id, selectionClass;
  }
  /**
  Get a [bookmark](https://prosemirror.net/docs/ref/#state.SelectionBookmark) for this selection,
  which is a value that can be mapped without having access to a
  current document, and later resolved to a real selection for a
  given document again. (This is used mostly by the history to
  track and restore old selections.) The default implementation of
  this method just converts the selection to a text selection and
  returns the bookmark for that.
  */
  getBookmark() {
    return TextSelection.between(this.$anchor, this.$head).getBookmark();
  }
};
Selection.prototype.visible = !0;
var SelectionRange = class {
  /**
  Create a range.
  */
  constructor($from, $to) {
    this.$from = $from, this.$to = $to;
  }
}, warnedAboutTextSelection = !1;
function checkTextSelection($pos) {
  !warnedAboutTextSelection && !$pos.parent.inlineContent && (warnedAboutTextSelection = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + $pos.parent.type.name + ")"));
}
var TextSelection = class _TextSelection extends Selection {
  /**
  Construct a text selection between the given points.
  */
  constructor($anchor, $head = $anchor) {
    checkTextSelection($anchor), checkTextSelection($head), super($anchor, $head);
  }
  /**
  Returns a resolved position if this is a cursor selection (an
  empty text selection), and null otherwise.
  */
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(doc3, mapping) {
    let $head = doc3.resolve(mapping.map(this.head));
    if (!$head.parent.inlineContent)
      return Selection.near($head);
    let $anchor = doc3.resolve(mapping.map(this.anchor));
    return new _TextSelection($anchor.parent.inlineContent ? $anchor : $head, $head);
  }
  replace(tr2, content = Slice.empty) {
    if (super.replace(tr2, content), content == Slice.empty) {
      let marks = this.$from.marksAcross(this.$to);
      marks && tr2.ensureMarks(marks);
    }
  }
  eq(other) {
    return other instanceof _TextSelection && other.anchor == this.anchor && other.head == this.head;
  }
  getBookmark() {
    return new TextBookmark(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  /**
  @internal
  */
  static fromJSON(doc3, json) {
    if (typeof json.anchor != "number" || typeof json.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new _TextSelection(doc3.resolve(json.anchor), doc3.resolve(json.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(doc3, anchor, head = anchor) {
    let $anchor = doc3.resolve(anchor);
    return new this($anchor, head == anchor ? $anchor : doc3.resolve(head));
  }
  /**
  Return a text selection that spans the given positions or, if
  they aren't text positions, find a text selection near them.
  `bias` determines whether the method searches forward (default)
  or backwards (negative number) first. Will fall back to calling
  [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
  doesn't contain a valid text position.
  */
  static between($anchor, $head, bias) {
    let dPos = $anchor.pos - $head.pos;
    if ((!bias || dPos) && (bias = dPos >= 0 ? 1 : -1), !$head.parent.inlineContent) {
      let found2 = Selection.findFrom($head, bias, !0) || Selection.findFrom($head, -bias, !0);
      if (found2)
        $head = found2.$head;
      else
        return Selection.near($head, bias);
    }
    return $anchor.parent.inlineContent || (dPos == 0 ? $anchor = $head : ($anchor = (Selection.findFrom($anchor, -bias, !0) || Selection.findFrom($anchor, bias, !0)).$anchor, $anchor.pos < $head.pos != dPos < 0 && ($anchor = $head))), new _TextSelection($anchor, $head);
  }
};
Selection.jsonID("text", TextSelection);
var TextBookmark = class _TextBookmark {
  constructor(anchor, head) {
    this.anchor = anchor, this.head = head;
  }
  map(mapping) {
    return new _TextBookmark(mapping.map(this.anchor), mapping.map(this.head));
  }
  resolve(doc3) {
    return TextSelection.between(doc3.resolve(this.anchor), doc3.resolve(this.head));
  }
}, NodeSelection = class _NodeSelection extends Selection {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor($pos) {
    let node = $pos.nodeAfter, $end = $pos.node(0).resolve($pos.pos + node.nodeSize);
    super($pos, $end), this.node = node;
  }
  map(doc3, mapping) {
    let { deleted, pos } = mapping.mapResult(this.anchor), $pos = doc3.resolve(pos);
    return deleted ? Selection.near($pos) : new _NodeSelection($pos);
  }
  content() {
    return new Slice(Fragment.from(this.node), 0, 0);
  }
  eq(other) {
    return other instanceof _NodeSelection && other.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new NodeBookmark(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(doc3, json) {
    if (typeof json.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new _NodeSelection(doc3.resolve(json.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(doc3, from2) {
    return new _NodeSelection(doc3.resolve(from2));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(node) {
    return !node.isText && node.type.spec.selectable !== !1;
  }
};
NodeSelection.prototype.visible = !1;
Selection.jsonID("node", NodeSelection);
var NodeBookmark = class _NodeBookmark {
  constructor(anchor) {
    this.anchor = anchor;
  }
  map(mapping) {
    let { deleted, pos } = mapping.mapResult(this.anchor);
    return deleted ? new TextBookmark(pos, pos) : new _NodeBookmark(pos);
  }
  resolve(doc3) {
    let $pos = doc3.resolve(this.anchor), node = $pos.nodeAfter;
    return node && NodeSelection.isSelectable(node) ? new NodeSelection($pos) : Selection.near($pos);
  }
}, AllSelection = class _AllSelection extends Selection {
  /**
  Create an all-selection over the given document.
  */
  constructor(doc3) {
    super(doc3.resolve(0), doc3.resolve(doc3.content.size));
  }
  replace(tr2, content = Slice.empty) {
    if (content == Slice.empty) {
      tr2.delete(0, tr2.doc.content.size);
      let sel = Selection.atStart(tr2.doc);
      sel.eq(tr2.selection) || tr2.setSelection(sel);
    } else
      super.replace(tr2, content);
  }
  toJSON() {
    return { type: "all" };
  }
  /**
  @internal
  */
  static fromJSON(doc3) {
    return new _AllSelection(doc3);
  }
  map(doc3) {
    return new _AllSelection(doc3);
  }
  eq(other) {
    return other instanceof _AllSelection;
  }
  getBookmark() {
    return AllBookmark;
  }
};
Selection.jsonID("all", AllSelection);
var AllBookmark = {
  map() {
    return this;
  },
  resolve(doc3) {
    return new AllSelection(doc3);
  }
};
function findSelectionIn(doc3, node, pos, index, dir, text2 = !1) {
  if (node.inlineContent)
    return TextSelection.create(doc3, pos);
  for (let i = index - (dir > 0 ? 0 : 1); dir > 0 ? i < node.childCount : i >= 0; i += dir) {
    let child = node.child(i);
    if (child.isAtom) {
      if (!text2 && NodeSelection.isSelectable(child))
        return NodeSelection.create(doc3, pos - (dir < 0 ? child.nodeSize : 0));
    } else {
      let inner = findSelectionIn(doc3, child, pos + dir, dir < 0 ? child.childCount : 0, dir, text2);
      if (inner)
        return inner;
    }
    pos += child.nodeSize * dir;
  }
  return null;
}
function selectionToInsertionEnd(tr2, startLen, bias) {
  let last = tr2.steps.length - 1;
  if (last < startLen)
    return;
  let step = tr2.steps[last];
  if (!(step instanceof ReplaceStep || step instanceof ReplaceAroundStep))
    return;
  let map2 = tr2.mapping.maps[last], end;
  map2.forEach((_from, _to, _newFrom, newTo) => {
    end == null && (end = newTo);
  }), tr2.setSelection(Selection.near(tr2.doc.resolve(end), bias));
}
var UPDATED_SEL = 1, UPDATED_MARKS = 2, UPDATED_SCROLL = 4, Transaction = class extends Transform {
  /**
  @internal
  */
  constructor(state) {
    super(state.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = state.selection, this.storedMarks = state.storedMarks;
  }
  /**
  The transaction's current selection. This defaults to the editor
  selection [mapped](https://prosemirror.net/docs/ref/#state.Selection.map) through the steps in the
  transaction, but can be overwritten with
  [`setSelection`](https://prosemirror.net/docs/ref/#state.Transaction.setSelection).
  */
  get selection() {
    return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
  }
  /**
  Update the transaction's current selection. Will determine the
  selection that the editor gets when the transaction is applied.
  */
  setSelection(selection) {
    if (selection.$from.doc != this.doc)
      throw new RangeError("Selection passed to setSelection must point at the current document");
    return this.curSelection = selection, this.curSelectionFor = this.steps.length, this.updated = (this.updated | UPDATED_SEL) & ~UPDATED_MARKS, this.storedMarks = null, this;
  }
  /**
  Whether the selection was explicitly updated by this transaction.
  */
  get selectionSet() {
    return (this.updated & UPDATED_SEL) > 0;
  }
  /**
  Set the current stored marks.
  */
  setStoredMarks(marks) {
    return this.storedMarks = marks, this.updated |= UPDATED_MARKS, this;
  }
  /**
  Make sure the current stored marks or, if that is null, the marks
  at the selection, match the given set of marks. Does nothing if
  this is already the case.
  */
  ensureMarks(marks) {
    return Mark.sameSet(this.storedMarks || this.selection.$from.marks(), marks) || this.setStoredMarks(marks), this;
  }
  /**
  Add a mark to the set of stored marks.
  */
  addStoredMark(mark) {
    return this.ensureMarks(mark.addToSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Remove a mark or mark type from the set of stored marks.
  */
  removeStoredMark(mark) {
    return this.ensureMarks(mark.removeFromSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Whether the stored marks were explicitly set for this transaction.
  */
  get storedMarksSet() {
    return (this.updated & UPDATED_MARKS) > 0;
  }
  /**
  @internal
  */
  addStep(step, doc3) {
    super.addStep(step, doc3), this.updated = this.updated & ~UPDATED_MARKS, this.storedMarks = null;
  }
  /**
  Update the timestamp for the transaction.
  */
  setTime(time) {
    return this.time = time, this;
  }
  /**
  Replace the current selection with the given slice.
  */
  replaceSelection(slice2) {
    return this.selection.replace(this, slice2), this;
  }
  /**
  Replace the selection with the given node. When `inheritMarks` is
  true and the content is inline, it inherits the marks from the
  place where it is inserted.
  */
  replaceSelectionWith(node, inheritMarks = !0) {
    let selection = this.selection;
    return inheritMarks && (node = node.mark(this.storedMarks || (selection.empty ? selection.$from.marks() : selection.$from.marksAcross(selection.$to) || Mark.none))), selection.replaceWith(this, node), this;
  }
  /**
  Delete the selection.
  */
  deleteSelection() {
    return this.selection.replace(this), this;
  }
  /**
  Replace the given range, or the selection if no range is given,
  with a text node containing the given string.
  */
  insertText(text2, from2, to) {
    let schema = this.doc.type.schema;
    if (from2 == null)
      return text2 ? this.replaceSelectionWith(schema.text(text2), !0) : this.deleteSelection();
    {
      if (to == null && (to = from2), !text2)
        return this.deleteRange(from2, to);
      let marks = this.storedMarks;
      if (!marks) {
        let $from = this.doc.resolve(from2);
        marks = to == from2 ? $from.marks() : $from.marksAcross(this.doc.resolve(to));
      }
      return this.replaceRangeWith(from2, to, schema.text(text2, marks)), !this.selection.empty && this.selection.to == from2 + text2.length && this.setSelection(Selection.near(this.selection.$to)), this;
    }
  }
  /**
  Store a metadata property in this transaction, keyed either by
  name or by plugin.
  */
  setMeta(key4, value) {
    return this.meta[typeof key4 == "string" ? key4 : key4.key] = value, this;
  }
  /**
  Retrieve a metadata property for a given name or plugin.
  */
  getMeta(key4) {
    return this.meta[typeof key4 == "string" ? key4 : key4.key];
  }
  /**
  Returns true if this transaction doesn't contain any metadata,
  and can thus safely be extended.
  */
  get isGeneric() {
    for (let _ in this.meta)
      return !1;
    return !0;
  }
  /**
  Indicate that the editor should scroll the selection into view
  when updated to the state produced by this transaction.
  */
  scrollIntoView() {
    return this.updated |= UPDATED_SCROLL, this;
  }
  /**
  True when this transaction has had `scrollIntoView` called on it.
  */
  get scrolledIntoView() {
    return (this.updated & UPDATED_SCROLL) > 0;
  }
};
function bind(f, self) {
  return !self || !f ? f : f.bind(self);
}
var FieldDesc = class {
  constructor(name, desc, self) {
    this.name = name, this.init = bind(desc.init, self), this.apply = bind(desc.apply, self);
  }
}, baseFields = [
  new FieldDesc("doc", {
    init(config) {
      return config.doc || config.schema.topNodeType.createAndFill();
    },
    apply(tr2) {
      return tr2.doc;
    }
  }),
  new FieldDesc("selection", {
    init(config, instance) {
      return config.selection || Selection.atStart(instance.doc);
    },
    apply(tr2) {
      return tr2.selection;
    }
  }),
  new FieldDesc("storedMarks", {
    init(config) {
      return config.storedMarks || null;
    },
    apply(tr2, _marks, _old, state) {
      return state.selection.$cursor ? tr2.storedMarks : null;
    }
  }),
  new FieldDesc("scrollToSelection", {
    init() {
      return 0;
    },
    apply(tr2, prev) {
      return tr2.scrolledIntoView ? prev + 1 : prev;
    }
  })
], Configuration = class {
  constructor(schema, plugins) {
    this.schema = schema, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = baseFields.slice(), plugins && plugins.forEach((plugin) => {
      if (this.pluginsByKey[plugin.key])
        throw new RangeError("Adding different instances of a keyed plugin (" + plugin.key + ")");
      this.plugins.push(plugin), this.pluginsByKey[plugin.key] = plugin, plugin.spec.state && this.fields.push(new FieldDesc(plugin.key, plugin.spec.state, plugin));
    });
  }
}, EditorState = class _EditorState {
  /**
  @internal
  */
  constructor(config) {
    this.config = config;
  }
  /**
  The schema of the state's document.
  */
  get schema() {
    return this.config.schema;
  }
  /**
  The plugins that are active in this state.
  */
  get plugins() {
    return this.config.plugins;
  }
  /**
  Apply the given transaction to produce a new state.
  */
  apply(tr2) {
    return this.applyTransaction(tr2).state;
  }
  /**
  @internal
  */
  filterTransaction(tr2, ignore = -1) {
    for (let i = 0; i < this.config.plugins.length; i++)
      if (i != ignore) {
        let plugin = this.config.plugins[i];
        if (plugin.spec.filterTransaction && !plugin.spec.filterTransaction.call(plugin, tr2, this))
          return !1;
      }
    return !0;
  }
  /**
  Verbose variant of [`apply`](https://prosemirror.net/docs/ref/#state.EditorState.apply) that
  returns the precise transactions that were applied (which might
  be influenced by the [transaction
  hooks](https://prosemirror.net/docs/ref/#state.PluginSpec.filterTransaction) of
  plugins) along with the new state.
  */
  applyTransaction(rootTr) {
    if (!this.filterTransaction(rootTr))
      return { state: this, transactions: [] };
    let trs = [rootTr], newState = this.applyInner(rootTr), seen = null;
    for (; ; ) {
      let haveNew = !1;
      for (let i = 0; i < this.config.plugins.length; i++) {
        let plugin = this.config.plugins[i];
        if (plugin.spec.appendTransaction) {
          let n = seen ? seen[i].n : 0, oldState = seen ? seen[i].state : this, tr2 = n < trs.length && plugin.spec.appendTransaction.call(plugin, n ? trs.slice(n) : trs, oldState, newState);
          if (tr2 && newState.filterTransaction(tr2, i)) {
            if (tr2.setMeta("appendedTransaction", rootTr), !seen) {
              seen = [];
              for (let j2 = 0; j2 < this.config.plugins.length; j2++)
                seen.push(j2 < i ? { state: newState, n: trs.length } : { state: this, n: 0 });
            }
            trs.push(tr2), newState = newState.applyInner(tr2), haveNew = !0;
          }
          seen && (seen[i] = { state: newState, n: trs.length });
        }
      }
      if (!haveNew)
        return { state: newState, transactions: trs };
    }
  }
  /**
  @internal
  */
  applyInner(tr2) {
    if (!tr2.before.eq(this.doc))
      throw new RangeError("Applying a mismatched transaction");
    let newInstance = new _EditorState(this.config), fields = this.config.fields;
    for (let i = 0; i < fields.length; i++) {
      let field = fields[i];
      newInstance[field.name] = field.apply(tr2, this[field.name], this, newInstance);
    }
    return newInstance;
  }
  /**
  Accessor that constructs and returns a new [transaction](https://prosemirror.net/docs/ref/#state.Transaction) from this state.
  */
  get tr() {
    return new Transaction(this);
  }
  /**
  Create a new state.
  */
  static create(config) {
    let $config = new Configuration(config.doc ? config.doc.type.schema : config.schema, config.plugins), instance = new _EditorState($config);
    for (let i = 0; i < $config.fields.length; i++)
      instance[$config.fields[i].name] = $config.fields[i].init(config, instance);
    return instance;
  }
  /**
  Create a new state based on this one, but with an adjusted set
  of active plugins. State fields that exist in both sets of
  plugins are kept unchanged. Those that no longer exist are
  dropped, and those that are new are initialized using their
  [`init`](https://prosemirror.net/docs/ref/#state.StateField.init) method, passing in the new
  configuration object..
  */
  reconfigure(config) {
    let $config = new Configuration(this.schema, config.plugins), fields = $config.fields, instance = new _EditorState($config);
    for (let i = 0; i < fields.length; i++) {
      let name = fields[i].name;
      instance[name] = this.hasOwnProperty(name) ? this[name] : fields[i].init(config, instance);
    }
    return instance;
  }
  /**
  Serialize this state to JSON. If you want to serialize the state
  of plugins, pass an object mapping property names to use in the
  resulting JSON object to plugin objects. The argument may also be
  a string or number, in which case it is ignored, to support the
  way `JSON.stringify` calls `toString` methods.
  */
  toJSON(pluginFields) {
    let result = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
    if (this.storedMarks && (result.storedMarks = this.storedMarks.map((m) => m.toJSON())), pluginFields && typeof pluginFields == "object")
      for (let prop in pluginFields) {
        if (prop == "doc" || prop == "selection")
          throw new RangeError("The JSON fields `doc` and `selection` are reserved");
        let plugin = pluginFields[prop], state = plugin.spec.state;
        state && state.toJSON && (result[prop] = state.toJSON.call(plugin, this[plugin.key]));
      }
    return result;
  }
  /**
  Deserialize a JSON representation of a state. `config` should
  have at least a `schema` field, and should contain array of
  plugins to initialize the state with. `pluginFields` can be used
  to deserialize the state of plugins, by associating plugin
  instances with the property names they use in the JSON object.
  */
  static fromJSON(config, json, pluginFields) {
    if (!json)
      throw new RangeError("Invalid input for EditorState.fromJSON");
    if (!config.schema)
      throw new RangeError("Required config field 'schema' missing");
    let $config = new Configuration(config.schema, config.plugins), instance = new _EditorState($config);
    return $config.fields.forEach((field) => {
      if (field.name == "doc")
        instance.doc = Node.fromJSON(config.schema, json.doc);
      else if (field.name == "selection")
        instance.selection = Selection.fromJSON(instance.doc, json.selection);
      else if (field.name == "storedMarks")
        json.storedMarks && (instance.storedMarks = json.storedMarks.map(config.schema.markFromJSON));
      else {
        if (pluginFields)
          for (let prop in pluginFields) {
            let plugin = pluginFields[prop], state = plugin.spec.state;
            if (plugin.key == field.name && state && state.fromJSON && Object.prototype.hasOwnProperty.call(json, prop)) {
              instance[field.name] = state.fromJSON.call(plugin, config, json[prop], instance);
              return;
            }
          }
        instance[field.name] = field.init(config, instance);
      }
    }), instance;
  }
};
function bindProps(obj, self, target) {
  for (let prop in obj) {
    let val = obj[prop];
    val instanceof Function ? val = val.bind(self) : prop == "handleDOMEvents" && (val = bindProps(val, self, {})), target[prop] = val;
  }
  return target;
}
var Plugin = class {
  /**
  Create a plugin.
  */
  constructor(spec) {
    this.spec = spec, this.props = {}, spec.props && bindProps(spec.props, this, this.props), this.key = spec.key ? spec.key.key : createKey("plugin");
  }
  /**
  Extract the plugin's state field from an editor state.
  */
  getState(state) {
    return state[this.key];
  }
}, keys = /* @__PURE__ */ Object.create(null);
function createKey(name) {
  return name in keys ? name + "$" + ++keys[name] : (keys[name] = 0, name + "$");
}
var PluginKey = class {
  /**
  Create a plugin key.
  */
  constructor(name = "key") {
    this.key = createKey(name);
  }
  /**
  Get the active plugin with this key, if any, from an editor
  state.
  */
  get(state) {
    return state.config.pluginsByKey[this.key];
  }
  /**
  Get the plugin's state from an editor state.
  */
  getState(state) {
    return state[this.key];
  }
};

// node_modules/prosemirror-commands/dist/index.js
var deleteSelection = (state, dispatch) => state.selection.empty ? !1 : (dispatch && dispatch(state.tr.deleteSelection().scrollIntoView()), !0);
function atBlockStart(state, view) {
  let { $cursor } = state.selection;
  return !$cursor || (view ? !view.endOfTextblock("backward", state) : $cursor.parentOffset > 0) ? null : $cursor;
}
var joinBackward = (state, dispatch, view) => {
  let $cursor = atBlockStart(state, view);
  if (!$cursor)
    return !1;
  let $cut = findCutBefore($cursor);
  if (!$cut) {
    let range = $cursor.blockRange(), target = range && liftTarget(range);
    return target == null ? !1 : (dispatch && dispatch(state.tr.lift(range, target).scrollIntoView()), !0);
  }
  let before = $cut.nodeBefore;
  if (deleteBarrier(state, $cut, dispatch, -1))
    return !0;
  if ($cursor.parent.content.size == 0 && (textblockAt(before, "end") || NodeSelection.isSelectable(before)))
    for (let depth = $cursor.depth; ; depth--) {
      let delStep = replaceStep(state.doc, $cursor.before(depth), $cursor.after(depth), Slice.empty);
      if (delStep && delStep.slice.size < delStep.to - delStep.from) {
        if (dispatch) {
          let tr2 = state.tr.step(delStep);
          tr2.setSelection(textblockAt(before, "end") ? Selection.findFrom(tr2.doc.resolve(tr2.mapping.map($cut.pos, -1)), -1) : NodeSelection.create(tr2.doc, $cut.pos - before.nodeSize)), dispatch(tr2.scrollIntoView());
        }
        return !0;
      }
      if (depth == 1 || $cursor.node(depth - 1).childCount > 1)
        break;
    }
  return before.isAtom && $cut.depth == $cursor.depth - 1 ? (dispatch && dispatch(state.tr.delete($cut.pos - before.nodeSize, $cut.pos).scrollIntoView()), !0) : !1;
}, joinTextblockBackward = (state, dispatch, view) => {
  let $cursor = atBlockStart(state, view);
  if (!$cursor)
    return !1;
  let $cut = findCutBefore($cursor);
  return $cut ? joinTextblocksAround(state, $cut, dispatch) : !1;
}, joinTextblockForward = (state, dispatch, view) => {
  let $cursor = atBlockEnd(state, view);
  if (!$cursor)
    return !1;
  let $cut = findCutAfter($cursor);
  return $cut ? joinTextblocksAround(state, $cut, dispatch) : !1;
};
function joinTextblocksAround(state, $cut, dispatch) {
  let before = $cut.nodeBefore, beforeText = before, beforePos = $cut.pos - 1;
  for (; !beforeText.isTextblock; beforePos--) {
    if (beforeText.type.spec.isolating)
      return !1;
    let child = beforeText.lastChild;
    if (!child)
      return !1;
    beforeText = child;
  }
  let after = $cut.nodeAfter, afterText = after, afterPos = $cut.pos + 1;
  for (; !afterText.isTextblock; afterPos++) {
    if (afterText.type.spec.isolating)
      return !1;
    let child = afterText.firstChild;
    if (!child)
      return !1;
    afterText = child;
  }
  let step = replaceStep(state.doc, beforePos, afterPos, Slice.empty);
  if (!step || step.from != beforePos || step instanceof ReplaceStep && step.slice.size >= afterPos - beforePos)
    return !1;
  if (dispatch) {
    let tr2 = state.tr.step(step);
    tr2.setSelection(TextSelection.create(tr2.doc, beforePos)), dispatch(tr2.scrollIntoView());
  }
  return !0;
}
function textblockAt(node, side, only = !1) {
  for (let scan = node; scan; scan = side == "start" ? scan.firstChild : scan.lastChild) {
    if (scan.isTextblock)
      return !0;
    if (only && scan.childCount != 1)
      return !1;
  }
  return !1;
}
var selectNodeBackward = (state, dispatch, view) => {
  let { $head, empty: empty2 } = state.selection, $cut = $head;
  if (!empty2)
    return !1;
  if ($head.parent.isTextblock) {
    if (view ? !view.endOfTextblock("backward", state) : $head.parentOffset > 0)
      return !1;
    $cut = findCutBefore($head);
  }
  let node = $cut && $cut.nodeBefore;
  return !node || !NodeSelection.isSelectable(node) ? !1 : (dispatch && dispatch(state.tr.setSelection(NodeSelection.create(state.doc, $cut.pos - node.nodeSize)).scrollIntoView()), !0);
};
function findCutBefore($pos) {
  if (!$pos.parent.type.spec.isolating)
    for (let i = $pos.depth - 1; i >= 0; i--) {
      if ($pos.index(i) > 0)
        return $pos.doc.resolve($pos.before(i + 1));
      if ($pos.node(i).type.spec.isolating)
        break;
    }
  return null;
}
function atBlockEnd(state, view) {
  let { $cursor } = state.selection;
  return !$cursor || (view ? !view.endOfTextblock("forward", state) : $cursor.parentOffset < $cursor.parent.content.size) ? null : $cursor;
}
var joinForward = (state, dispatch, view) => {
  let $cursor = atBlockEnd(state, view);
  if (!$cursor)
    return !1;
  let $cut = findCutAfter($cursor);
  if (!$cut)
    return !1;
  let after = $cut.nodeAfter;
  if (deleteBarrier(state, $cut, dispatch, 1))
    return !0;
  if ($cursor.parent.content.size == 0 && (textblockAt(after, "start") || NodeSelection.isSelectable(after))) {
    let delStep = replaceStep(state.doc, $cursor.before(), $cursor.after(), Slice.empty);
    if (delStep && delStep.slice.size < delStep.to - delStep.from) {
      if (dispatch) {
        let tr2 = state.tr.step(delStep);
        tr2.setSelection(textblockAt(after, "start") ? Selection.findFrom(tr2.doc.resolve(tr2.mapping.map($cut.pos)), 1) : NodeSelection.create(tr2.doc, tr2.mapping.map($cut.pos))), dispatch(tr2.scrollIntoView());
      }
      return !0;
    }
  }
  return after.isAtom && $cut.depth == $cursor.depth - 1 ? (dispatch && dispatch(state.tr.delete($cut.pos, $cut.pos + after.nodeSize).scrollIntoView()), !0) : !1;
}, selectNodeForward = (state, dispatch, view) => {
  let { $head, empty: empty2 } = state.selection, $cut = $head;
  if (!empty2)
    return !1;
  if ($head.parent.isTextblock) {
    if (view ? !view.endOfTextblock("forward", state) : $head.parentOffset < $head.parent.content.size)
      return !1;
    $cut = findCutAfter($head);
  }
  let node = $cut && $cut.nodeAfter;
  return !node || !NodeSelection.isSelectable(node) ? !1 : (dispatch && dispatch(state.tr.setSelection(NodeSelection.create(state.doc, $cut.pos)).scrollIntoView()), !0);
};
function findCutAfter($pos) {
  if (!$pos.parent.type.spec.isolating)
    for (let i = $pos.depth - 1; i >= 0; i--) {
      let parent = $pos.node(i);
      if ($pos.index(i) + 1 < parent.childCount)
        return $pos.doc.resolve($pos.after(i + 1));
      if (parent.type.spec.isolating)
        break;
    }
  return null;
}
var joinUp = (state, dispatch) => {
  let sel = state.selection, nodeSel = sel instanceof NodeSelection, point;
  if (nodeSel) {
    if (sel.node.isTextblock || !canJoin(state.doc, sel.from))
      return !1;
    point = sel.from;
  } else if (point = joinPoint(state.doc, sel.from, -1), point == null)
    return !1;
  if (dispatch) {
    let tr2 = state.tr.join(point);
    nodeSel && tr2.setSelection(NodeSelection.create(tr2.doc, point - state.doc.resolve(point).nodeBefore.nodeSize)), dispatch(tr2.scrollIntoView());
  }
  return !0;
}, joinDown = (state, dispatch) => {
  let sel = state.selection, point;
  if (sel instanceof NodeSelection) {
    if (sel.node.isTextblock || !canJoin(state.doc, sel.to))
      return !1;
    point = sel.to;
  } else if (point = joinPoint(state.doc, sel.to, 1), point == null)
    return !1;
  return dispatch && dispatch(state.tr.join(point).scrollIntoView()), !0;
}, lift2 = (state, dispatch) => {
  let { $from, $to } = state.selection, range = $from.blockRange($to), target = range && liftTarget(range);
  return target == null ? !1 : (dispatch && dispatch(state.tr.lift(range, target).scrollIntoView()), !0);
}, newlineInCode = (state, dispatch) => {
  let { $head, $anchor } = state.selection;
  return !$head.parent.type.spec.code || !$head.sameParent($anchor) ? !1 : (dispatch && dispatch(state.tr.insertText(`
`).scrollIntoView()), !0);
};
function defaultBlockAt(match) {
  for (let i = 0; i < match.edgeCount; i++) {
    let { type } = match.edge(i);
    if (type.isTextblock && !type.hasRequiredAttrs())
      return type;
  }
  return null;
}
var exitCode = (state, dispatch) => {
  let { $head, $anchor } = state.selection;
  if (!$head.parent.type.spec.code || !$head.sameParent($anchor))
    return !1;
  let above = $head.node(-1), after = $head.indexAfter(-1), type = defaultBlockAt(above.contentMatchAt(after));
  if (!type || !above.canReplaceWith(after, after, type))
    return !1;
  if (dispatch) {
    let pos = $head.after(), tr2 = state.tr.replaceWith(pos, pos, type.createAndFill());
    tr2.setSelection(Selection.near(tr2.doc.resolve(pos), 1)), dispatch(tr2.scrollIntoView());
  }
  return !0;
}, createParagraphNear = (state, dispatch) => {
  let sel = state.selection, { $from, $to } = sel;
  if (sel instanceof AllSelection || $from.parent.inlineContent || $to.parent.inlineContent)
    return !1;
  let type = defaultBlockAt($to.parent.contentMatchAt($to.indexAfter()));
  if (!type || !type.isTextblock)
    return !1;
  if (dispatch) {
    let side = (!$from.parentOffset && $to.index() < $to.parent.childCount ? $from : $to).pos, tr2 = state.tr.insert(side, type.createAndFill());
    tr2.setSelection(TextSelection.create(tr2.doc, side + 1)), dispatch(tr2.scrollIntoView());
  }
  return !0;
}, liftEmptyBlock = (state, dispatch) => {
  let { $cursor } = state.selection;
  if (!$cursor || $cursor.parent.content.size)
    return !1;
  if ($cursor.depth > 1 && $cursor.after() != $cursor.end(-1)) {
    let before = $cursor.before();
    if (canSplit(state.doc, before))
      return dispatch && dispatch(state.tr.split(before).scrollIntoView()), !0;
  }
  let range = $cursor.blockRange(), target = range && liftTarget(range);
  return target == null ? !1 : (dispatch && dispatch(state.tr.lift(range, target).scrollIntoView()), !0);
};
function splitBlockAs(splitNode) {
  return (state, dispatch) => {
    if (state.selection instanceof NodeSelection && state.selection.node.isBlock) {
      let { $from: $from2 } = state.selection;
      return !$from2.parentOffset || !canSplit(state.doc, $from2.pos) ? !1 : (dispatch && dispatch(state.tr.split($from2.pos).scrollIntoView()), !0);
    }
    if (!state.selection.$from.depth)
      return !1;
    let tr2 = state.tr;
    !state.selection.empty && (state.selection instanceof TextSelection || state.selection instanceof AllSelection) && tr2.deleteSelection();
    let { $from } = tr2.selection, mapFrom = tr2.steps.length, types = [], splitDepth, deflt, atEnd = !1, atStart = !1;
    for (let d = $from.depth; ; d--)
      if ($from.node(d).isBlock) {
        atEnd = $from.end(d) == $from.pos + ($from.depth - d), atStart = $from.start(d) == $from.pos - ($from.depth - d), deflt = defaultBlockAt($from.node(d - 1).contentMatchAt($from.indexAfter(d - 1)));
        let splitType = splitNode && splitNode($from.parent, atEnd, $from);
        types.unshift(splitType || (atEnd && deflt ? { type: deflt } : null)), splitDepth = d;
        break;
      } else {
        if (d == 1)
          return !1;
        types.unshift(null);
      }
    let splitPos = $from.pos, can = canSplit(tr2.doc, splitPos, types.length, types);
    if (can || (types[0] = deflt ? { type: deflt } : null, can = canSplit(tr2.doc, splitPos, types.length, types)), !can)
      return !1;
    if (tr2.split(splitPos, types.length, types), !atEnd && atStart && $from.node(splitDepth).type != deflt) {
      let mapping = tr2.mapping.slice(mapFrom), first2 = mapping.map($from.before(splitDepth)), $first = tr2.doc.resolve(first2);
      deflt && $from.node(splitDepth - 1).canReplaceWith($first.index(), $first.index() + 1, deflt) && tr2.setNodeMarkup(mapping.map($from.before(splitDepth)), deflt);
    }
    return dispatch && dispatch(tr2.scrollIntoView()), !0;
  };
}
var splitBlock = splitBlockAs();
var selectParentNode = (state, dispatch) => {
  let { $from, to } = state.selection, pos, same = $from.sharedDepth(to);
  return same == 0 ? !1 : (pos = $from.before(same), dispatch && dispatch(state.tr.setSelection(NodeSelection.create(state.doc, pos))), !0);
}, selectAll = (state, dispatch) => (dispatch && dispatch(state.tr.setSelection(new AllSelection(state.doc))), !0);
function joinMaybeClear(state, $pos, dispatch) {
  let before = $pos.nodeBefore, after = $pos.nodeAfter, index = $pos.index();
  return !before || !after || !before.type.compatibleContent(after.type) ? !1 : !before.content.size && $pos.parent.canReplace(index - 1, index) ? (dispatch && dispatch(state.tr.delete($pos.pos - before.nodeSize, $pos.pos).scrollIntoView()), !0) : !$pos.parent.canReplace(index, index + 1) || !(after.isTextblock || canJoin(state.doc, $pos.pos)) ? !1 : (dispatch && dispatch(state.tr.join($pos.pos).scrollIntoView()), !0);
}
function deleteBarrier(state, $cut, dispatch, dir) {
  let before = $cut.nodeBefore, after = $cut.nodeAfter, conn, match, isolated = before.type.spec.isolating || after.type.spec.isolating;
  if (!isolated && joinMaybeClear(state, $cut, dispatch))
    return !0;
  let canDelAfter = !isolated && $cut.parent.canReplace($cut.index(), $cut.index() + 1);
  if (canDelAfter && (conn = (match = before.contentMatchAt(before.childCount)).findWrapping(after.type)) && match.matchType(conn[0] || after.type).validEnd) {
    if (dispatch) {
      let end = $cut.pos + after.nodeSize, wrap2 = Fragment.empty;
      for (let i = conn.length - 1; i >= 0; i--)
        wrap2 = Fragment.from(conn[i].create(null, wrap2));
      wrap2 = Fragment.from(before.copy(wrap2));
      let tr2 = state.tr.step(new ReplaceAroundStep($cut.pos - 1, end, $cut.pos, end, new Slice(wrap2, 1, 0), conn.length, !0)), $joinAt = tr2.doc.resolve(end + 2 * conn.length);
      $joinAt.nodeAfter && $joinAt.nodeAfter.type == before.type && canJoin(tr2.doc, $joinAt.pos) && tr2.join($joinAt.pos), dispatch(tr2.scrollIntoView());
    }
    return !0;
  }
  let selAfter = after.type.spec.isolating || dir > 0 && isolated ? null : Selection.findFrom($cut, 1), range = selAfter && selAfter.$from.blockRange(selAfter.$to), target = range && liftTarget(range);
  if (target != null && target >= $cut.depth)
    return dispatch && dispatch(state.tr.lift(range, target).scrollIntoView()), !0;
  if (canDelAfter && textblockAt(after, "start", !0) && textblockAt(before, "end")) {
    let at2 = before, wrap2 = [];
    for (; wrap2.push(at2), !at2.isTextblock; )
      at2 = at2.lastChild;
    let afterText = after, afterDepth = 1;
    for (; !afterText.isTextblock; afterText = afterText.firstChild)
      afterDepth++;
    if (at2.canReplace(at2.childCount, at2.childCount, afterText.content)) {
      if (dispatch) {
        let end = Fragment.empty;
        for (let i = wrap2.length - 1; i >= 0; i--)
          end = Fragment.from(wrap2[i].copy(end));
        let tr2 = state.tr.step(new ReplaceAroundStep($cut.pos - wrap2.length, $cut.pos + after.nodeSize, $cut.pos + afterDepth, $cut.pos + after.nodeSize - afterDepth, new Slice(end, wrap2.length, 0), 0, !0));
        dispatch(tr2.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function selectTextblockSide(side) {
  return function(state, dispatch) {
    let sel = state.selection, $pos = side < 0 ? sel.$from : sel.$to, depth = $pos.depth;
    for (; $pos.node(depth).isInline; ) {
      if (!depth)
        return !1;
      depth--;
    }
    return $pos.node(depth).isTextblock ? (dispatch && dispatch(state.tr.setSelection(TextSelection.create(state.doc, side < 0 ? $pos.start(depth) : $pos.end(depth)))), !0) : !1;
  };
}
var selectTextblockStart = selectTextblockSide(-1), selectTextblockEnd = selectTextblockSide(1);
function wrapIn(nodeType, attrs = null) {
  return function(state, dispatch) {
    let { $from, $to } = state.selection, range = $from.blockRange($to), wrapping = range && findWrapping(range, nodeType, attrs);
    return wrapping ? (dispatch && dispatch(state.tr.wrap(range, wrapping).scrollIntoView()), !0) : !1;
  };
}
function setBlockType2(nodeType, attrs = null) {
  return function(state, dispatch) {
    let applicable = !1;
    for (let i = 0; i < state.selection.ranges.length && !applicable; i++) {
      let { $from: { pos: from2 }, $to: { pos: to } } = state.selection.ranges[i];
      state.doc.nodesBetween(from2, to, (node, pos) => {
        if (applicable)
          return !1;
        if (!(!node.isTextblock || node.hasMarkup(nodeType, attrs)))
          if (node.type == nodeType)
            applicable = !0;
          else {
            let $pos = state.doc.resolve(pos), index = $pos.index();
            applicable = $pos.parent.canReplaceWith(index, index + 1, nodeType);
          }
      });
    }
    if (!applicable)
      return !1;
    if (dispatch) {
      let tr2 = state.tr;
      for (let i = 0; i < state.selection.ranges.length; i++) {
        let { $from: { pos: from2 }, $to: { pos: to } } = state.selection.ranges[i];
        tr2.setBlockType(from2, to, nodeType, attrs);
      }
      dispatch(tr2.scrollIntoView());
    }
    return !0;
  };
}
function chainCommands(...commands) {
  return function(state, dispatch, view) {
    for (let i = 0; i < commands.length; i++)
      if (commands[i](state, dispatch, view))
        return !0;
    return !1;
  };
}
var backspace = chainCommands(deleteSelection, joinBackward, selectNodeBackward), del = chainCommands(deleteSelection, joinForward, selectNodeForward), pcBaseKeymap = {
  Enter: chainCommands(newlineInCode, createParagraphNear, liftEmptyBlock, splitBlock),
  "Mod-Enter": exitCode,
  Backspace: backspace,
  "Mod-Backspace": backspace,
  "Shift-Backspace": backspace,
  Delete: del,
  "Mod-Delete": del,
  "Mod-a": selectAll
}, macBaseKeymap = {
  "Ctrl-h": pcBaseKeymap.Backspace,
  "Alt-Backspace": pcBaseKeymap["Mod-Backspace"],
  "Ctrl-d": pcBaseKeymap.Delete,
  "Ctrl-Alt-Backspace": pcBaseKeymap["Mod-Delete"],
  "Alt-Delete": pcBaseKeymap["Mod-Delete"],
  "Alt-d": pcBaseKeymap["Mod-Delete"],
  "Ctrl-a": selectTextblockStart,
  "Ctrl-e": selectTextblockEnd
};
for (let key4 in pcBaseKeymap)
  macBaseKeymap[key4] = pcBaseKeymap[key4];
var mac = typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform ? os.platform() == "darwin" : !1;

// node_modules/prosemirror-schema-list/dist/index.js
function wrapInList(listType, attrs = null) {
  return function(state, dispatch) {
    let { $from, $to } = state.selection, range = $from.blockRange($to);
    if (!range)
      return !1;
    let tr2 = dispatch ? state.tr : null;
    return wrapRangeInList(tr2, range, listType, attrs) ? (dispatch && dispatch(tr2.scrollIntoView()), !0) : !1;
  };
}
function wrapRangeInList(tr2, range, listType, attrs = null) {
  let doJoin = !1, outerRange = range, doc3 = range.$from.doc;
  if (range.depth >= 2 && range.$from.node(range.depth - 1).type.compatibleContent(listType) && range.startIndex == 0) {
    if (range.$from.index(range.depth - 1) == 0)
      return !1;
    let $insert = doc3.resolve(range.start - 2);
    outerRange = new NodeRange($insert, $insert, range.depth), range.endIndex < range.parent.childCount && (range = new NodeRange(range.$from, doc3.resolve(range.$to.end(range.depth)), range.depth)), doJoin = !0;
  }
  let wrap2 = findWrapping(outerRange, listType, attrs, range);
  return wrap2 ? (tr2 && doWrapInList(tr2, range, wrap2, doJoin, listType), !0) : !1;
}
function doWrapInList(tr2, range, wrappers, joinBefore, listType) {
  let content = Fragment.empty;
  for (let i = wrappers.length - 1; i >= 0; i--)
    content = Fragment.from(wrappers[i].type.create(wrappers[i].attrs, content));
  tr2.step(new ReplaceAroundStep(range.start - (joinBefore ? 2 : 0), range.end, range.start, range.end, new Slice(content, 0, 0), wrappers.length, !0));
  let found2 = 0;
  for (let i = 0; i < wrappers.length; i++)
    wrappers[i].type == listType && (found2 = i + 1);
  let splitDepth = wrappers.length - found2, splitPos = range.start + wrappers.length - (joinBefore ? 2 : 0), parent = range.parent;
  for (let i = range.startIndex, e = range.endIndex, first2 = !0; i < e; i++, first2 = !1)
    !first2 && splitDepth && canSplit(tr2.doc, splitPos, splitDepth) && (tr2.split(splitPos, splitDepth), splitPos += 2 * splitDepth), splitPos += parent.child(i).nodeSize;
  return tr2;
}
function isItem(itemType, type) {
  return itemType instanceof NodeType ? type == itemType : itemType.indexOf(type) > -1;
}
function liftListItem(itemType) {
  return function(state, dispatch) {
    let { $from, $to } = state.selection, range = $from.blockRange($to, (node) => node.childCount > 0 && isItem(itemType, node.firstChild.type));
    return range ? dispatch ? isItem(itemType, $from.node(range.depth - 1).type) ? liftToOuterList(state, dispatch, range) : liftOutOfList(state, dispatch, range) : !0 : !1;
  };
}
function liftToOuterList(state, dispatch, range) {
  let tr2 = state.tr, end = range.end, endOfList = range.$to.end(range.depth), itemType = range.parent.child(range.endIndex - 1).type;
  end < endOfList && (tr2.step(new ReplaceAroundStep(end - 1, endOfList, end, endOfList, new Slice(Fragment.from(itemType.create(null, range.parent.copy())), 1, 0), 1, !0)), range = new NodeRange(tr2.doc.resolve(range.$from.pos), tr2.doc.resolve(endOfList), range.depth));
  let target = liftTarget(range);
  if (target == null)
    return !1;
  tr2.lift(range, target);
  let $after = tr2.doc.resolve(tr2.mapping.map(end, -1) - 1);
  return canJoin(tr2.doc, $after.pos) && $after.nodeBefore.type == $after.nodeAfter.type && tr2.join($after.pos), dispatch(tr2.scrollIntoView()), !0;
}
function liftOutOfList(state, dispatch, range) {
  let tr2 = state.tr, list = range.parent;
  for (let pos = range.end, i = range.endIndex - 1, e = range.startIndex; i > e; i--)
    pos -= list.child(i).nodeSize, tr2.delete(pos - 1, pos + 1);
  let $start = tr2.doc.resolve(range.start), item = $start.nodeAfter;
  if (tr2.mapping.map(range.end) != range.start + $start.nodeAfter.nodeSize)
    return !1;
  let atStart = range.startIndex == 0, atEnd = range.endIndex == list.childCount, parent = $start.node(-1), indexBefore = $start.index(-1);
  if (!parent.canReplace(indexBefore + (atStart ? 0 : 1), indexBefore + 1, item.content.append(atEnd ? Fragment.empty : Fragment.from(list))))
    return !1;
  let start2 = $start.pos, end = start2 + item.nodeSize;
  return tr2.step(new ReplaceAroundStep(start2 - (atStart ? 1 : 0), end + (atEnd ? 1 : 0), start2 + 1, end - 1, new Slice((atStart ? Fragment.empty : Fragment.from(list.copy(Fragment.empty))).append(atEnd ? Fragment.empty : Fragment.from(list.copy(Fragment.empty))), atStart ? 0 : 1, atEnd ? 0 : 1), atStart ? 0 : 1)), dispatch(tr2.scrollIntoView()), !0;
}
function sinkListItem(itemType) {
  return function(state, dispatch) {
    let { $from, $to } = state.selection, range = $from.blockRange($to, (node) => node.childCount > 0 && isItem(itemType, node.firstChild.type));
    if (!range)
      return !1;
    let startIndex = range.startIndex;
    if (startIndex == 0)
      return !1;
    let parent = range.parent, nodeBefore = parent.child(startIndex - 1);
    if (!isItem(itemType, nodeBefore.type))
      return !1;
    if (dispatch) {
      let nestedBefore = nodeBefore.lastChild && nodeBefore.lastChild.type == parent.type, inner = Fragment.from(nestedBefore ? nodeBefore.lastChild.lastChild.type.create() : null), slice2 = new Slice(Fragment.from(nodeBefore.type.create(null, Fragment.from(parent.type.create(null, inner)))), nestedBefore ? 3 : 1, 0), before = range.start, after = range.end;
      dispatch(state.tr.step(new ReplaceAroundStep(before - (nestedBefore ? 3 : 1), after, before, after, slice2, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}

// node_modules/prosemirror-view/dist/index.js
var domIndex = function(node) {
  for (var index = 0; ; index++)
    if (node = node.previousSibling, !node)
      return index;
};
function parentNode(node) {
  let parent = node.assignedSlot || node.parentNode;
  return parent && parent.nodeType == 11 ? parent.host : parent;
}
var reusedRange = null;
function textRange(node, from2, to) {
  let range = reusedRange || (reusedRange = document.createRange());
  return range.setEnd(node, to ?? node.nodeValue.length), range.setStart(node, from2 || 0), range;
}
function clearReusedRange() {
  reusedRange = null;
}
function isEquivalentPosition(node, off, targetNode, targetOff) {
  return targetNode && (scanFor(node, off, targetNode, targetOff, -1) || scanFor(node, off, targetNode, targetOff, 1));
}
var atomElements = /^(img|br|input|textarea|hr)$/i;
function scanFor(node, off, targetNode, targetOff, dir) {
  for (var _a; ; ) {
    if (node == targetNode && off == targetOff)
      return !0;
    if (off == (dir < 0 ? 0 : nodeSize(node))) {
      let parent = node.parentNode;
      if (!parent || !isElt(parent) || hasNodeDesc(node) || atomElements.test(node.nodeName) || node.contentEditable == "false")
        return !1;
      off = domIndex(node) + (dir < 0 ? 0 : 1), node = parent;
    } else if (isElt(node)) {
      let child = node.childNodes[off + (dir < 0 ? -1 : 0)];
      if (isElt(child) && child.contentEditable == "false")
        if (!((_a = child.pmViewDesc) === null || _a === void 0) && _a.ignoreForSelection)
          off += dir;
        else
          return !1;
      else {
        if (hasNodeDesc(child) || atomElements.test(child.nodeName))
          return !1;
        node = child, off = dir < 0 ? nodeSize(node) : 0;
      }
    } else
      return !1;
  }
}
function nodeSize(node) {
  return node.nodeType == 3 ? node.nodeValue.length : node.childNodes.length;
}
function isElt(node) {
  return node.nodeType == 1;
}
function isText(node) {
  return node.nodeType == 3;
}
function contains(parent, child) {
  return child ? parent.contains(isElt(child) ? child : child.parentNode) : !1;
}
function textNodeBefore(node, offset) {
  for (; ; ) {
    if (isText(node) && offset)
      return node;
    if (isElt(node) && offset > 0) {
      if (node.contentEditable == "false")
        return null;
      node = node.childNodes[offset - 1], offset = nodeSize(node);
    } else if (node.parentNode && !hasNodeDesc(node, !0))
      offset = domIndex(node), node = node.parentNode;
    else
      return null;
  }
}
function textNodeAfter(node, offset) {
  for (; ; ) {
    if (isText(node) && offset < node.nodeValue.length)
      return node;
    if (isElt(node) && offset < node.childNodes.length) {
      if (node.contentEditable == "false")
        return null;
      node = node.childNodes[offset], offset = 0;
    } else if (node.parentNode && !hasNodeDesc(node, !0))
      offset = domIndex(node) + 1, node = node.parentNode;
    else
      return null;
  }
}
function isOnEdge(node, offset, parent) {
  for (let atStart = offset == 0, atEnd = offset == nodeSize(node); atStart || atEnd; ) {
    if (node == parent)
      return !0;
    let index = domIndex(node);
    if (node = node.parentNode, !node)
      return !1;
    atStart = atStart && index == 0, atEnd = atEnd && index == nodeSize(node);
  }
}
function hasNodeDesc(dom, isBlock = !1) {
  let desc;
  for (let cur = dom; cur && !(desc = cur.pmViewDesc); cur = cur.parentNode)
    ;
  return desc && desc.node && (!isBlock || desc.node.isBlock) && (desc.dom == dom || desc.contentDOM == dom);
}
function selectionCollapsed(domSel) {
  return domSel.focusNode && isEquivalentPosition(domSel.focusNode, domSel.focusOffset, domSel.anchorNode, domSel.anchorOffset);
}
function writeSelection(sel, range) {
  sel.collapse(range.anchorNode, range.anchorOffset), (range.focusNode != range.anchorNode || range.focusOffset != range.anchorOffset) && sel.extend(range.focusNode, range.focusOffset);
}
function keyEvent(keyCode, key4) {
  let event = document.createEvent("Event");
  return event.initEvent("keydown", !0, !0), event.keyCode = keyCode, event.key = event.code = key4, event;
}
function deepActiveElement(doc3) {
  let elt = doc3.activeElement;
  for (; elt && elt.shadowRoot; )
    elt = elt.shadowRoot.activeElement;
  return elt;
}
function caretFromPoint(doc3, x2, y2) {
  if (doc3.caretPositionFromPoint)
    try {
      let pos = doc3.caretPositionFromPoint(x2, y2);
      if (pos)
        return { node: pos.offsetNode, offset: Math.min(nodeSize(pos.offsetNode), pos.offset) };
    } catch {
    }
  if (doc3.caretRangeFromPoint) {
    let range = doc3.caretRangeFromPoint(x2, y2);
    if (range)
      return { node: range.startContainer, offset: Math.min(nodeSize(range.startContainer), range.startOffset) };
  }
}
var nav = typeof navigator < "u" ? navigator : null, doc2 = typeof document < "u" ? document : null, agent = nav && nav.userAgent || "", gecko = /gecko\/(\d+)/i.test(agent) && !/edge?\//i.test(agent);
gecko && +(/Firefox\/(\d+)/.exec(agent) || [0, 0])[1];
var _chrome = /Chrome\/(\d+)/.exec(agent), chrome2 = !!_chrome, chrome_version = _chrome ? +_chrome[1] : 0, safari = !!nav && /Apple Computer/.test(nav.vendor), ios = safari && (/Mobile\/\w+/.test(agent) || !!nav && nav.maxTouchPoints > 2), mac2 = ios || (nav ? /Mac/.test(nav.platform) : !1), windows = nav ? /Win/.test(nav.platform) : !1, android = /Android \d/.test(agent), webkit = !!doc2 && "webkitFontSmoothing" in doc2.documentElement.style, webkit_version = webkit ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function windowRect(doc3) {
  let vp = doc3.defaultView && doc3.defaultView.visualViewport;
  return vp ? {
    left: 0,
    right: vp.width,
    top: 0,
    bottom: vp.height
  } : {
    left: 0,
    right: doc3.documentElement.clientWidth,
    top: 0,
    bottom: doc3.documentElement.clientHeight
  };
}
function getSide(value, side) {
  return typeof value == "number" ? value : value[side];
}
function clientRect(node) {
  let rect = node.getBoundingClientRect(), scaleX = rect.width / node.offsetWidth || 1, scaleY = rect.height / node.offsetHeight || 1;
  return {
    left: rect.left,
    right: rect.left + node.clientWidth * scaleX,
    top: rect.top,
    bottom: rect.top + node.clientHeight * scaleY
  };
}
function rectNextTo(node, offset, dir) {
  for (; ; )
    if (dir < 0 ? offset : offset < nodeSize(node)) {
      if (isText(node))
        return singleRect(textRange(node, offset + (dir < 0 ? -1 : 0), offset + (dir > 0 ? 1 : 0)), -dir);
      let next = node.childNodes[dir < 0 ? offset - 1 : offset];
      if (isText(next))
        node = next, offset = dir < 0 ? next.nodeValue.length : 0;
      else return isElt(next) ? singleRect(next, -dir) : null;
    } else {
      if (hasNodeDesc(node, !0) || !node.parentNode)
        return null;
      offset = domIndex(node) + (dir < 0 ? 0 : 1), node = node.parentNode;
    }
}
function scrollRectIntoView(view, rect, startDOM) {
  if (!nonZero(rect) && rect.left == 0)
    return;
  let scrollThreshold = view.someProp("scrollThreshold") || 0, scrollMargin = view.someProp("scrollMargin") || 5, doc3 = view.dom.ownerDocument;
  for (let parent = startDOM || view.dom; parent; ) {
    if (!isElt(parent)) {
      parent = parentNode(parent);
      continue;
    }
    let atTop = parent == doc3.body, bounding = atTop ? windowRect(doc3) : clientRect(parent), moveX = 0, moveY = 0;
    if (rect.top < bounding.top + getSide(scrollThreshold, "top") ? moveY = -(bounding.top - rect.top + getSide(scrollMargin, "top")) : rect.bottom > bounding.bottom - getSide(scrollThreshold, "bottom") && (moveY = rect.bottom - rect.top > bounding.bottom - bounding.top ? rect.top + getSide(scrollMargin, "top") - bounding.top : rect.bottom - bounding.bottom + getSide(scrollMargin, "bottom")), rect.left < bounding.left + getSide(scrollThreshold, "left") ? moveX = -(bounding.left - rect.left + getSide(scrollMargin, "left")) : rect.right > bounding.right - getSide(scrollThreshold, "right") && (moveX = rect.right - bounding.right + getSide(scrollMargin, "right")), moveX || moveY)
      if (atTop)
        doc3.defaultView.scrollBy(moveX, moveY);
      else {
        let startX = parent.scrollLeft, startY = parent.scrollTop;
        moveY && (parent.scrollTop += moveY), moveX && (parent.scrollLeft += moveX);
        let dX = parent.scrollLeft - startX, dY = parent.scrollTop - startY;
        rect = { left: rect.left - dX, top: rect.top - dY, right: rect.right - dX, bottom: rect.bottom - dY };
      }
    let pos = atTop ? "fixed" : getComputedStyle(parent).position;
    if (/^(fixed|sticky)$/.test(pos))
      break;
    parent = pos == "absolute" ? parent.offsetParent : parentNode(parent);
  }
}
function storeScrollPos(view) {
  let rect = view.dom.getBoundingClientRect(), startY = Math.max(0, rect.top), refDOM, refTop;
  for (let x2 = (rect.left + rect.right) / 2, y2 = startY + 1; y2 < Math.min(innerHeight, rect.bottom); y2 += 5) {
    let dom = view.root.elementFromPoint(x2, y2);
    if (!dom || dom == view.dom || !view.dom.contains(dom))
      continue;
    let localRect = dom.getBoundingClientRect();
    if (localRect.top >= startY - 20) {
      refDOM = dom, refTop = localRect.top;
      break;
    }
  }
  return { refDOM, refTop, stack: scrollStack(view.dom) };
}
function scrollStack(dom) {
  let stack = [], doc3 = dom.ownerDocument;
  for (let cur = dom; cur && (stack.push({ dom: cur, top: cur.scrollTop, left: cur.scrollLeft }), dom != doc3); cur = parentNode(cur))
    ;
  return stack;
}
function resetScrollPos({ refDOM, refTop, stack }) {
  let newRefTop = refDOM ? refDOM.getBoundingClientRect().top : 0;
  restoreScrollStack(stack, newRefTop == 0 ? 0 : newRefTop - refTop);
}
function restoreScrollStack(stack, dTop) {
  for (let i = 0; i < stack.length; i++) {
    let { dom, top, left } = stack[i];
    dom.scrollTop != top + dTop && (dom.scrollTop = top + dTop), dom.scrollLeft != left && (dom.scrollLeft = left);
  }
}
var preventScrollSupported = null;
function focusPreventScroll(dom) {
  if (dom.setActive)
    return dom.setActive();
  if (preventScrollSupported)
    return dom.focus(preventScrollSupported);
  let stored = scrollStack(dom);
  dom.focus(preventScrollSupported == null ? {
    get preventScroll() {
      return preventScrollSupported = { preventScroll: !0 }, !0;
    }
  } : void 0), preventScrollSupported || (preventScrollSupported = !1, restoreScrollStack(stored, 0));
}
function findOffsetInNode(node, coords) {
  let closest, dxClosest = 2e8, coordsClosest, offset = 0, rowBot = coords.top, rowTop = coords.top, firstBelow, coordsBelow;
  for (let child = node.firstChild, childIndex = 0; child; child = child.nextSibling, childIndex++) {
    let rects;
    if (isElt(child))
      rects = child.getClientRects();
    else if (isText(child))
      rects = textRange(child).getClientRects();
    else
      continue;
    for (let i = 0; i < rects.length; i++) {
      let rect = rects[i];
      if (rect.top <= rowBot && rect.bottom >= rowTop) {
        rowBot = Math.max(rect.bottom, rowBot), rowTop = Math.min(rect.top, rowTop);
        let dx = rect.left > coords.left ? rect.left - coords.left : rect.right < coords.left ? coords.left - rect.right : 0;
        if (dx < dxClosest) {
          closest = child, dxClosest = dx, coordsClosest = dx && isText(closest) ? {
            left: rect.right < coords.left ? rect.right : rect.left,
            top: coords.top
          } : coords, isElt(child) && dx && (offset = childIndex + (coords.left >= (rect.left + rect.right) / 2 ? 1 : 0));
          continue;
        }
      } else rect.top > coords.top && !firstBelow && rect.left <= coords.left && rect.right >= coords.left && (firstBelow = child, coordsBelow = { left: Math.max(rect.left, Math.min(rect.right, coords.left)), top: rect.top });
      !closest && (coords.left >= rect.right && coords.top >= rect.top || coords.left >= rect.left && coords.top >= rect.bottom) && (offset = childIndex + 1);
    }
  }
  return !closest && firstBelow && (closest = firstBelow, coordsClosest = coordsBelow, dxClosest = 0), closest && isText(closest) ? findOffsetInText(closest, coordsClosest) : !closest || dxClosest ? { node, offset } : findOffsetInNode(closest, coordsClosest);
}
function findOffsetInText(node, coords) {
  let len = node.nodeValue.length, range = document.createRange(), result;
  for (let i = 0; i < len; i++) {
    range.setEnd(node, i + 1), range.setStart(node, i);
    let rect = singleRect(range, 1);
    if (rect.top != rect.bottom && inRect(coords, rect)) {
      result = { node, offset: i + (coords.left >= (rect.left + rect.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return range.detach(), result || { node, offset: 0 };
}
function inRect(coords, rect) {
  return coords.left >= rect.left - 1 && coords.left <= rect.right + 1 && coords.top >= rect.top - 1 && coords.top <= rect.bottom + 1;
}
function targetKludge(dom, coords) {
  let parent = dom.parentNode;
  return parent && /^li$/i.test(parent.nodeName) && coords.left < dom.getBoundingClientRect().left ? parent : dom;
}
function posFromElement(view, elt, coords) {
  let { node, offset } = findOffsetInNode(elt, coords), bias = -1;
  if (isElt(node) && !node.firstChild) {
    let rect = node.getBoundingClientRect();
    bias = rect.left != rect.right && coords.left > (rect.left + rect.right) / 2 ? 1 : -1;
  }
  return { pos: view.docView.posFromDOM(node, offset, bias), affinity: affinityFromCoords(node, offset, coords) };
}
function horizDist(x2, rect) {
  return x2 < rect.left ? rect.left - x2 : x2 > rect.right ? x2 - rect.right : 0;
}
function affinityFromCoords(node, offset, coords) {
  let before = rectNextTo(node, offset, -1), after = rectNextTo(node, offset, 1);
  return before ? after ? before.bottom <= after.top ? coords.top > (before.bottom + after.top) / 2 ? 1 : -1 : horizDist(coords.left, before) < horizDist(coords.left, after) ? -1 : 1 : -1 : 1;
}
function posFromCaret(view, node, offset, coords) {
  let outsideBlock = -1;
  for (let cur = node; cur != view.dom; ) {
    let desc = view.docView.nearestDesc(cur, !0), rect;
    if (!desc)
      return null;
    if (isElt(desc.dom) && ((rect = desc.dom.getBoundingClientRect()).width || rect.height)) {
      if (!desc.contentDOM && !desc.node.isText && coords.left >= rect.left && coords.left <= rect.right && coords.top >= rect.top && coords.top <= rect.bottom) {
        let before = desc.node.isBlock ? coords.top < (rect.top + rect.bottom) / 2 : coords.left < (rect.left + rect.right) / 2;
        return { pos: before ? desc.posBefore : desc.posAfter, affinity: before ? 1 : -1 };
      }
      desc.node.isBlock && desc.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(desc.dom.nodeName) && (coords.top < rect.top || coords.top > rect.bottom) && (outsideBlock = coords.top < rect.top ? desc.posBefore : desc.posAfter);
    }
    cur = desc.dom.parentNode;
  }
  return outsideBlock > -1 ? { pos: outsideBlock, affinity: 0 } : {
    pos: view.docView.posFromDOM(node, offset, -1),
    affinity: affinityFromCoords(node, offset, coords)
  };
}
function elementFromPoint(element, coords, box) {
  let len = element.childNodes.length;
  if (len && box.top < box.bottom)
    for (let startI = Math.max(0, Math.min(len - 1, Math.floor(len * (coords.top - box.top) / (box.bottom - box.top)) - 2)), i = startI; ; ) {
      let child = element.childNodes[i];
      if (isElt(child)) {
        let rects = child.getClientRects();
        for (let j2 = 0; j2 < rects.length; j2++) {
          let rect = rects[j2];
          if (inRect(coords, rect))
            return elementFromPoint(child, coords, rect);
        }
      }
      if ((i = (i + 1) % len) == startI)
        break;
    }
  return element;
}
function posAtCoords(view, coords) {
  let doc3 = view.dom.ownerDocument, node, offset = 0, caret = caretFromPoint(doc3, coords.left, coords.top);
  caret && ({ node, offset } = caret);
  let elt = (view.root.elementFromPoint ? view.root : doc3).elementFromPoint(coords.left, coords.top), pos, affinity = 0;
  if (!elt || !view.dom.contains(elt)) {
    let box = view.dom.getBoundingClientRect();
    if (!inRect(coords, box) || (elt = elementFromPoint(view.dom, coords, box), !elt))
      return null;
  }
  if (safari)
    for (let p = elt; node && p; p = parentNode(p))
      p.draggable && (node = void 0);
  if (elt = targetKludge(elt, coords), node) {
    if (gecko && isElt(node) && (offset = Math.min(offset, node.childNodes.length), offset < node.childNodes.length)) {
      let next = node.childNodes[offset], box;
      next.nodeName == "IMG" && (box = next.getBoundingClientRect()).right <= coords.left && box.bottom > coords.top && offset++;
    }
    let prev;
    if (webkit && offset && isElt(node) && isElt(prev = node.childNodes[offset - 1]) && prev.contentEditable == "false" && prev.getBoundingClientRect().top >= coords.top && offset--, node == view.dom && offset == node.childNodes.length - 1 && isElt(node.lastChild) && coords.top > node.lastChild.getBoundingClientRect().bottom)
      pos = view.state.doc.content.size;
    else if (offset == 0 || !isElt(node) || node.childNodes[offset - 1].nodeName != "BR") {
      let found2 = posFromCaret(view, node, offset, coords);
      found2 && ({ pos, affinity } = found2);
    }
  }
  pos == null && ({ pos, affinity } = posFromElement(view, elt, coords));
  let desc = view.docView.nearestDesc(elt, !0);
  return { pos, inside: desc ? desc.posAtStart - desc.border : -1, affinity };
}
function nonZero(rect) {
  return rect.top < rect.bottom || rect.left < rect.right;
}
function singleRect(target, bias) {
  let rects = target.getClientRects();
  if (rects.length) {
    let first2 = rects[bias < 0 ? 0 : rects.length - 1];
    if (nonZero(first2))
      return first2;
  }
  return Array.prototype.find.call(rects, nonZero) || target.getBoundingClientRect();
}
var BIDI = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function coordsAtPos(view, pos, side) {
  let { node, offset, atom } = view.docView.domFromPos(pos, side < 0 ? -1 : 1), supportEmptyRange = webkit || gecko;
  if (isText(node))
    if (supportEmptyRange && (BIDI.test(node.nodeValue) || (side < 0 ? !offset : offset == node.nodeValue.length))) {
      let rect = singleRect(textRange(node, offset, offset), side);
      if (gecko && offset && /\s/.test(node.nodeValue[offset - 1]) && offset < node.nodeValue.length) {
        let rectBefore = singleRect(textRange(node, offset - 1, offset - 1), -1);
        if (rectBefore.top == rect.top) {
          let rectAfter = singleRect(textRange(node, offset, offset + 1), -1);
          if (rectAfter.top != rect.top)
            return flattenV(rectAfter, rectAfter.left < rectBefore.left);
        }
      }
      return rect;
    } else {
      let from2 = offset, to = offset, takeSide = side < 0 ? 1 : -1;
      return side < 0 && !offset ? (to++, takeSide = -1) : side >= 0 && offset == node.nodeValue.length ? (from2--, takeSide = 1) : side < 0 ? from2-- : to++, flattenV(singleRect(textRange(node, from2, to), takeSide), takeSide < 0);
    }
  if (!view.state.doc.resolve(pos - (atom || 0)).parent.inlineContent) {
    if (atom == null && offset && (side < 0 || offset == nodeSize(node))) {
      let before = node.childNodes[offset - 1];
      if (isElt(before))
        return flattenH(before.getBoundingClientRect(), !1);
    }
    if (atom == null && offset < nodeSize(node)) {
      let after = node.childNodes[offset];
      if (isElt(after))
        return flattenH(after.getBoundingClientRect(), !0);
    }
    return flattenH(node.getBoundingClientRect(), side >= 0);
  }
  if (atom == null && offset && (side < 0 || offset == nodeSize(node))) {
    let before = node.childNodes[offset - 1], target = isText(before) ? textRange(before, nodeSize(before) - (supportEmptyRange ? 0 : 1)) : isElt(before) && (before.nodeName != "BR" || !before.nextSibling) ? before : null;
    if (target)
      return flattenV(singleRect(target, 1), !1);
  }
  if (atom == null && offset < nodeSize(node)) {
    let after = node.childNodes[offset];
    for (; after.pmViewDesc && after.pmViewDesc.ignoreForCoords; )
      after = after.nextSibling;
    let target = after ? isText(after) ? textRange(after, 0, supportEmptyRange ? 0 : 1) : isElt(after) ? after : null : null;
    if (target)
      return flattenV(singleRect(target, -1), !0);
  }
  return flattenV(singleRect(isText(node) ? textRange(node) : node, -side), side >= 0);
}
function flattenV(rect, left) {
  if (rect.width == 0)
    return rect;
  let x2 = left ? rect.left : rect.right;
  return { top: rect.top, bottom: rect.bottom, left: x2, right: x2 };
}
function flattenH(rect, top) {
  if (rect.height == 0)
    return rect;
  let y2 = top ? rect.top : rect.bottom;
  return { top: y2, bottom: y2, left: rect.left, right: rect.right };
}
function withFlushedState(view, state, f) {
  let viewState = view.state, active = view.root.activeElement;
  viewState != state && view.updateState(state), active != view.dom && view.focus();
  try {
    return f();
  } finally {
    viewState != state && view.updateState(viewState), active != view.dom && active && active.focus();
  }
}
function endOfTextblockVertical(view, state, dir) {
  let sel = state.selection, $pos = dir == "up" ? sel.$from : sel.$to;
  return withFlushedState(view, state, () => {
    let { node: dom } = view.docView.domFromPos($pos.pos, dir == "up" ? -1 : 1);
    for (; ; ) {
      let nearest = view.docView.nearestDesc(dom, !0);
      if (!nearest)
        break;
      if (nearest.node.isBlock) {
        dom = nearest.contentDOM || nearest.dom;
        break;
      }
      dom = nearest.dom.parentNode;
    }
    let coords = coordsAtPos(view, $pos.pos, 1);
    for (let child = dom.firstChild; child; child = child.nextSibling) {
      let boxes;
      if (isElt(child))
        boxes = child.getClientRects();
      else if (isText(child))
        boxes = textRange(child, 0, child.nodeValue.length).getClientRects();
      else
        continue;
      for (let i = 0; i < boxes.length; i++) {
        let box = boxes[i];
        if (box.bottom > box.top + 1 && (dir == "up" ? coords.top - box.top > (box.bottom - coords.top) * 2 : box.bottom - coords.bottom > (coords.bottom - box.top) * 2))
          return !1;
      }
    }
    return !0;
  });
}
var maybeRTL = /[\u0590-\u08ac]/;
function endOfTextblockHorizontal(view, state, dir) {
  let { $head } = state.selection;
  if (!$head.parent.isTextblock)
    return !1;
  let offset = $head.parentOffset, atStart = !offset, atEnd = offset == $head.parent.content.size, sel = view.domSelection();
  return sel ? !maybeRTL.test($head.parent.textContent) || !sel.modify ? dir == "left" || dir == "backward" ? atStart : atEnd : withFlushedState(view, state, () => {
    let range = view.domSel.readRange(), oldBidiLevel = sel.caretBidiLevel;
    sel.modify("move", dir, "character");
    let parentDOM = $head.depth ? view.docView.domAfterPos($head.before()) : view.dom, { focusNode: newNode, focusOffset: newOff } = view.domSel.readRange(), result = newNode && !contains(parentDOM, newNode) || range.focusNode == newNode && range.focusOffset == newOff;
    return writeSelection(sel, range), oldBidiLevel != null && (sel.caretBidiLevel = oldBidiLevel), result;
  }) : $head.pos == $head.start() || $head.pos == $head.end();
}
var cachedState = null, cachedDir = null, cachedResult = !1;
function endOfTextblock(view, state, dir) {
  return cachedState == state && cachedDir == dir ? cachedResult : (cachedState = state, cachedDir = dir, cachedResult = dir == "up" || dir == "down" ? endOfTextblockVertical(view, state, dir) : endOfTextblockHorizontal(view, state, dir));
}
var ViewDesc = class {
  constructor(parent, children, dom, contentDOM) {
    this.parent = parent, this.children = children, this.dom = dom, this.contentDOM = contentDOM, this.damage = 0, dom.pmViewDesc = this;
  }
  // Used to check whether a given description corresponds to a
  // widget/mark/node.
  matchesWidget(widget) {
    return !1;
  }
  matchesMark(mark) {
    return !1;
  }
  matchesNode(node, outerDeco, innerDeco) {
    return !1;
  }
  matchesHack(nodeName) {
    return !1;
  }
  // When parsing in-editor content (in domchange.js), we allow
  // descriptions to determine the parse rules that should be used to
  // parse them.
  parseRule(addedNodes) {
    return null;
  }
  // Used by the editor's event handler to ignore events that come
  // from certain descs.
  stopEvent(event) {
    return !1;
  }
  // The size of the content represented by this desc.
  get size() {
    let size = 0;
    for (let i = 0; i < this.children.length; i++)
      size += this.children[i].size;
    return size;
  }
  // For block nodes, this represents the space taken up by their
  // start/end tokens.
  get border() {
    return 0;
  }
  destroy() {
    this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
    for (let i = 0; i < this.children.length; i++)
      this.children[i].destroy();
  }
  posBeforeChild(child) {
    for (let i = 0, pos = this.posAtStart; ; i++) {
      let cur = this.children[i];
      if (cur == child)
        return pos;
      pos += cur.size;
    }
  }
  get posBefore() {
    return this.parent.posBeforeChild(this);
  }
  get posAtStart() {
    return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
  }
  get posAfter() {
    return this.posBefore + this.size;
  }
  get posAtEnd() {
    return this.posAtStart + this.size - 2 * this.border;
  }
  localPosFromDOM(dom, offset, bias) {
    if (this.contentDOM && contains(this.contentDOM, dom))
      if (bias < 0) {
        let domBefore, desc;
        if (dom == this.contentDOM)
          domBefore = dom.childNodes[offset - 1];
        else {
          for (; dom.parentNode != this.contentDOM; )
            dom = dom.parentNode;
          domBefore = dom.previousSibling;
        }
        for (; domBefore && !((desc = domBefore.pmViewDesc) && desc.parent == this); )
          domBefore = domBefore.previousSibling;
        return domBefore ? this.posBeforeChild(desc) + desc.size : this.posAtStart;
      } else {
        let domAfter, desc;
        if (dom == this.contentDOM)
          domAfter = dom.childNodes[offset];
        else {
          for (; dom.parentNode != this.contentDOM; )
            dom = dom.parentNode;
          domAfter = dom.nextSibling;
        }
        for (; domAfter && !((desc = domAfter.pmViewDesc) && desc.parent == this); )
          domAfter = domAfter.nextSibling;
        return domAfter ? this.posBeforeChild(desc) : this.posAtEnd;
      }
    let atEnd;
    if (dom == this.dom && this.contentDOM)
      atEnd = offset > domIndex(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) {
      let rel = dom.compareDocumentPosition(this.contentDOM);
      rel & 16 ? atEnd = offset > Array.from(dom.childNodes).findIndex((n) => n.contains(this.contentDOM)) : atEnd = !(rel & 4);
    } else if (this.dom.firstChild) {
      if (offset == 0)
        for (let search = dom; ; search = search.parentNode) {
          if (search == this.dom) {
            atEnd = !1;
            break;
          }
          if (search.previousSibling)
            break;
        }
      if (atEnd == null && offset == dom.childNodes.length)
        for (let search = dom; ; search = search.parentNode) {
          if (search == this.dom) {
            atEnd = !0;
            break;
          }
          if (search.nextSibling)
            break;
        }
    }
    return atEnd ?? bias > 0 ? this.posAtEnd : this.posAtStart;
  }
  nearestDesc(dom, onlyNodes = !1) {
    for (let first2 = !0, cur = dom; cur; cur = cur.parentNode) {
      let desc = this.getDesc(cur), nodeDOM;
      if (desc && (!onlyNodes || desc.node))
        if (first2 && (nodeDOM = desc.nodeDOM) && !(isElt(nodeDOM) ? contains(nodeDOM, dom) : nodeDOM == dom))
          first2 = !1;
        else
          return desc;
    }
  }
  getDesc(dom) {
    let desc = dom.pmViewDesc;
    for (let cur = desc; cur; cur = cur.parent)
      if (cur == this)
        return desc;
  }
  posFromDOM(dom, offset, bias) {
    for (let scan = dom; scan; scan = scan.parentNode) {
      let desc = this.getDesc(scan);
      if (desc)
        return desc.localPosFromDOM(dom, offset, bias);
    }
    return -1;
  }
  // Find the desc for the node after the given pos, if any. (When a
  // parent node overrode rendering, there might not be one.)
  descAt(pos) {
    for (let i = 0, offset = 0; i < this.children.length; i++) {
      let child = this.children[i], end = offset + child.size;
      if (offset == pos && end != offset) {
        for (; !child.border && child.children.length; )
          for (let i2 = 0; i2 < child.children.length; i2++) {
            let inner = child.children[i2];
            if (inner.size) {
              child = inner;
              break;
            }
          }
        return child;
      }
      if (pos < end)
        return child.descAt(pos - offset - child.border);
      offset = end;
    }
  }
  domFromPos(pos, side) {
    if (!this.contentDOM)
      return { node: this.dom, offset: 0, atom: pos + 1 };
    let i = 0, offset = 0;
    for (let curPos = 0; i < this.children.length; i++) {
      let child = this.children[i], end = curPos + child.size;
      if (end > pos) {
        offset = pos - curPos;
        break;
      }
      curPos = end;
    }
    if (offset)
      return this.children[i].domFromPos(offset - this.children[i].border, side);
    for (; i > 0; i--) {
      let prev = this.children[i - 1];
      if (prev.size || !(prev instanceof BufferHackViewDesc || prev instanceof WidgetViewDesc && prev.side >= 0))
        break;
    }
    if (side <= 0) {
      let prev, enter2 = !0;
      for (; prev = i ? this.children[i - 1] : null, !(!prev || prev.dom.parentNode == this.contentDOM); i--, enter2 = !1)
        ;
      return prev && side && enter2 && !prev.border && !prev.domAtom ? prev.domFromPos(prev.size, side) : { node: this.contentDOM, offset: prev ? domIndex(prev.dom) + 1 : 0 };
    } else {
      let next, enter2 = !0;
      for (; next = i < this.children.length ? this.children[i] : null, !(!next || next.dom.parentNode == this.contentDOM); i++, enter2 = !1)
        ;
      return next && enter2 && !next.border && !next.domAtom ? next.domFromPos(0, side) : { node: this.contentDOM, offset: next ? domIndex(next.dom) : this.contentDOM.childNodes.length };
    }
  }
  // Used to find a DOM range in a single parent for a given changed
  // range.
  parseRange(from2, to, base2 = 0) {
    if (this.children.length == 0)
      return { node: this.contentDOM, from: from2, to, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let fromOffset = -1, toOffset = -1;
    for (let offset = base2, i = 0; ; i++) {
      let child = this.children[i], end = offset + child.size;
      if (fromOffset == -1 && from2 <= end) {
        let childBase = offset + child.border;
        if (from2 >= childBase && to <= end - child.border && child.node && child.contentDOM && this.contentDOM.contains(child.contentDOM))
          return child.parseRange(from2, to, childBase);
        from2 = offset;
        for (let j2 = i; j2 > 0; j2--) {
          let prev = this.children[j2 - 1];
          if (prev.size && prev.dom.parentNode == this.contentDOM && !prev.emptyChildAt(1)) {
            fromOffset = domIndex(prev.dom) + 1;
            break;
          }
          from2 -= prev.size;
        }
        fromOffset == -1 && (fromOffset = 0);
      }
      if (fromOffset > -1 && (end > to || i == this.children.length - 1)) {
        to = end;
        for (let j2 = i + 1; j2 < this.children.length; j2++) {
          let next = this.children[j2];
          if (next.size && next.dom.parentNode == this.contentDOM && !next.emptyChildAt(-1)) {
            toOffset = domIndex(next.dom);
            break;
          }
          to += next.size;
        }
        toOffset == -1 && (toOffset = this.contentDOM.childNodes.length);
        break;
      }
      offset = end;
    }
    return { node: this.contentDOM, from: from2, to, fromOffset, toOffset };
  }
  emptyChildAt(side) {
    if (this.border || !this.contentDOM || !this.children.length)
      return !1;
    let child = this.children[side < 0 ? 0 : this.children.length - 1];
    return child.size == 0 || child.emptyChildAt(side);
  }
  domAfterPos(pos) {
    let { node, offset } = this.domFromPos(pos, 0);
    if (!isElt(node) || offset == node.childNodes.length)
      throw new RangeError("No node after pos " + pos);
    return node.childNodes[offset];
  }
  ignoreMutation(mutation) {
    return !this.contentDOM && mutation.type != "selection";
  }
  get contentLost() {
    return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
  }
  markDamage(damage) {
    damage && (this.damage |= damage, this.markParentDamage());
  }
  markParentDamage() {
    for (let cur = this; ; ) {
      let { parent } = cur;
      if (!parent || parent.damage & 1)
        break;
      parent.damage |= 1, cur = parent;
    }
  }
  get domAtom() {
    return !1;
  }
  get ignoreForCoords() {
    return !1;
  }
  get ignoreForSelection() {
    return !1;
  }
  isText(text2) {
    return !1;
  }
}, WidgetViewDesc = class extends ViewDesc {
  constructor(parent, widget, view, pos) {
    let self, dom = widget.type.toDOM;
    if (typeof dom == "function" && (dom = dom(view, () => {
      if (!self)
        return pos;
      if (self.parent)
        return self.parent.posBeforeChild(self);
    })), !widget.type.spec.raw) {
      let elt = isElt(dom) ? dom : document.createElement("span");
      elt != dom && (elt.appendChild(dom), dom = elt), elt.hasAttribute("contenteditable") || (elt.contentEditable = "false"), elt.classList.add("ProseMirror-widget");
    }
    super(parent, [], dom, null), this.widget = widget, this.widget = widget, self = this;
  }
  matchesWidget(widget) {
    return !this.damage && widget.type.eq(this.widget.type);
  }
  parseRule() {
    return { ignore: !0 };
  }
  stopEvent(event) {
    let stop = this.widget.spec.stopEvent;
    return stop ? stop(event) : !1;
  }
  ignoreMutation(mutation) {
    return mutation.type != "selection" || this.widget.spec.ignoreSelection;
  }
  destroy() {
    this.widget.type.destroy(this.dom), super.destroy();
  }
  get domAtom() {
    return !0;
  }
  get ignoreForSelection() {
    return !!this.widget.type.spec.relaxedSide;
  }
  get side() {
    return this.widget.type.side;
  }
}, CompositionViewDesc = class extends ViewDesc {
  constructor(parent, dom, textDOM, text2) {
    super(parent, [], dom, null), this.textDOM = textDOM, this.text = text2;
  }
  get size() {
    return this.text.length;
  }
  localPosFromDOM(dom, offset) {
    return dom != this.textDOM ? this.posAtStart + (offset ? this.size : 0) : this.posAtStart + offset;
  }
  domFromPos(pos) {
    return { node: this.textDOM, offset: pos };
  }
  ignoreMutation(mut) {
    return mut.type === "characterData" && mut.target.nodeValue == mut.oldValue;
  }
}, MarkViewDesc = class _MarkViewDesc extends ViewDesc {
  constructor(parent, mark, dom, contentDOM, spec) {
    super(parent, [], dom, contentDOM), this.mark = mark, this.spec = spec;
  }
  static create(parent, mark, inline2, view) {
    let custom = view.nodeViews[mark.type.name], spec = custom && custom(mark, view, inline2);
    return (!spec || !spec.dom) && (spec = DOMSerializer.renderSpec(document, mark.type.spec.toDOM(mark, inline2), null, mark.attrs)), new _MarkViewDesc(parent, mark, spec.dom, spec.contentDOM || spec.dom, spec);
  }
  parseRule() {
    return this.damage & 4 || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(mark) {
    return !(this.damage & 4) && this.mark.eq(mark);
  }
  markDamage(damage) {
    var _a;
    this.damage |= damage, (_a = this.parent) === null || _a === void 0 || _a.markDamage(
      2
      /* Damage.ChildList */
    );
  }
  slice(from2, to, view) {
    let copy2 = _MarkViewDesc.create(this.parent, this.mark, !0, view), nodes = this.children, size = this.size;
    to < size && (nodes = replaceNodes(nodes, to, size, view)), from2 > 0 && (nodes = replaceNodes(nodes, 0, from2, view));
    for (let i = 0; i < nodes.length; i++)
      nodes[i].parent = copy2;
    return copy2.children = nodes, copy2;
  }
  ignoreMutation(mutation) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(mutation) : super.ignoreMutation(mutation);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
}, NodeViewDesc = class _NodeViewDesc extends ViewDesc {
  constructor(parent, node, outerDeco, innerDeco, dom, contentDOM, nodeDOM) {
    super(parent, [], dom, contentDOM), this.node = node, this.outerDeco = outerDeco, this.innerDeco = innerDeco, this.nodeDOM = nodeDOM;
  }
  // By default, a node is rendered using the `toDOM` method from the
  // node type spec. But client code can use the `nodeViews` spec to
  // supply a custom node view, which can influence various aspects of
  // the way the node works.
  //
  // (Using subclassing for this was intentionally decided against,
  // since it'd require exposing a whole slew of finicky
  // implementation details to the user code that they probably will
  // never need.)
  static create(parent, node, outerDeco, innerDeco, view, pos) {
    let custom = view.nodeViews[node.type.name], descObj, spec = custom && custom(node, view, () => {
      if (!descObj)
        return pos;
      if (descObj.parent)
        return descObj.parent.posBeforeChild(descObj);
    }, outerDeco, innerDeco), dom = spec && spec.dom, contentDOM = spec && spec.contentDOM;
    if (node.isText) {
      if (!dom)
        dom = document.createTextNode(node.text);
      else if (!isText(dom))
        throw new RangeError("Text must be rendered as a DOM text node");
    } else dom || ({ dom, contentDOM } = DOMSerializer.renderSpec(document, node.type.spec.toDOM(node), null, node.attrs));
    !contentDOM && !node.isText && dom.nodeName != "BR" && (dom.hasAttribute("contenteditable") || (dom.contentEditable = "false"), node.type.spec.draggable && (dom.draggable = !0));
    let nodeDOM = dom;
    return dom = applyOuterDeco(dom, outerDeco, node), spec ? descObj = new CustomNodeViewDesc(parent, node, outerDeco, innerDeco, dom, contentDOM || null, nodeDOM, spec) : node.isText ? new TextViewDesc(parent, node, outerDeco, innerDeco, dom, nodeDOM) : new _NodeViewDesc(parent, node, outerDeco, innerDeco, dom, contentDOM || null, nodeDOM);
  }
  parseRule(addedNodes) {
    if (this.node.type.spec.reparseInView)
      return null;
    let rule = { node: this.node.type.name, attrs: this.node.attrs };
    if (this.node.type.whitespace == "pre" && (rule.preserveWhitespace = "full"), !this.contentDOM)
      rule.getContent = () => this.node.content;
    else if (!this.contentLost)
      rule.contentElement = this.contentDOM;
    else {
      for (let i = this.children.length - 1; i >= 0; i--) {
        let child = this.children[i];
        if (this.dom.contains(child.dom.parentNode)) {
          rule.contentElement = child.dom.parentNode;
          break;
        }
      }
      if (!rule.contentElement) {
        let found2 = addedNodes && addedNodes.find((n) => isElt(n) && addedNodes.indexOf(n.parentNode) < 0 && this.dom.contains(n));
        found2 ? rule.contentElement = found2 : rule.getContent = () => Fragment.empty;
      }
    }
    return rule;
  }
  matchesNode(node, outerDeco, innerDeco) {
    return !this.damage && node.eq(this.node) && sameOuterDeco(outerDeco, this.outerDeco) && innerDeco.eq(this.innerDeco);
  }
  get size() {
    return this.node.nodeSize;
  }
  get border() {
    return this.node.isLeaf ? 0 : 1;
  }
  // Syncs `this.children` to match `this.node.content` and the local
  // decorations, possibly introducing nesting for marks. Then, in a
  // separate step, syncs the DOM inside `this.contentDOM` to
  // `this.children`.
  updateChildren(view, pos) {
    let inline2 = this.node.inlineContent, off = pos, composition = view.composing ? this.localCompositionInfo(view, pos) : null, localComposition = composition && composition.pos > -1 ? composition : null, compositionInChild = composition && composition.pos < 0, updater = new ViewTreeUpdater(this, localComposition && localComposition.node, view), addBuffers = this.node.inlineContent, atBufferPos = addBuffers && this.node.isBlock;
    iterDeco(this.node, this.innerDeco, (widget, i, insideNode) => {
      widget.spec.marks ? updater.syncToMarks(widget.spec.marks, inline2, view, i) : widget.type.side >= 0 && !insideNode && updater.syncToMarks(i == this.node.childCount ? Mark.none : this.node.child(i).marks, inline2, view, i), updater.placeWidget(widget, view, off);
    }, (child, outerDeco, innerDeco, i) => {
      updater.syncToMarks(child.marks, inline2, view, i), atBufferPos && child.isAtom && !child.isText && updater.addHackNode("IMG", updater.top);
      let compIndex;
      updater.findNodeMatch(child, outerDeco, innerDeco, i) || compositionInChild && view.state.selection.from > off && view.state.selection.to < off + child.nodeSize && (compIndex = updater.findIndexWithChild(composition.node)) > -1 && updater.updateNodeAt(child, outerDeco, innerDeco, compIndex, view, off) || updater.updateNextNode(child, outerDeco, innerDeco, view, i, off) || updater.addNode(child, outerDeco, innerDeco, view, off), off += child.nodeSize, addBuffers && (atBufferPos = child.isAtom && !child.isText);
    }), updater.syncToMarks([], inline2, view, 0), this.node.isTextblock && updater.addTextblockHacks(), updater.destroyRest(), (updater.changed || this.damage & 2) && (localComposition && this.protectLocalComposition(view, localComposition), renderDescs(this.contentDOM, this.children, view), ios && iosHacks(this.dom));
  }
  localCompositionInfo(view, pos) {
    let { from: from2, to } = view.state.selection;
    if (!(view.state.selection instanceof TextSelection) || from2 < pos || to > pos + this.node.content.size)
      return null;
    let textNode = view.input.compositionNode;
    if (!textNode || !this.dom.contains(textNode.parentNode))
      return null;
    if (this.node.inlineContent) {
      let text2 = textNode.nodeValue, textPos = findTextInFragment(this.node.content, text2, from2 - pos, to - pos);
      return textPos < 0 ? null : { node: textNode, pos: textPos, text: text2 };
    } else
      return { node: textNode, pos: -1, text: "" };
  }
  protectLocalComposition(view, { node, pos, text: text2 }) {
    if (this.getDesc(node))
      return;
    let topNode = node;
    for (; topNode.parentNode != this.contentDOM; topNode = topNode.parentNode) {
      for (; topNode.previousSibling; )
        topNode.parentNode.removeChild(topNode.previousSibling);
      for (; topNode.nextSibling; )
        topNode.parentNode.removeChild(topNode.nextSibling);
      topNode.pmViewDesc && (topNode.pmViewDesc = void 0);
    }
    let desc = new CompositionViewDesc(this, topNode, node, text2);
    view.input.compositionNodes.push(desc), this.children = replaceNodes(this.children, pos, pos + text2.length, view, desc);
  }
  // If this desc must be updated to match the given node decoration,
  // do so and return true. pos is the position before the node, or -1
  // for the document.
  update(node, outerDeco, innerDeco, view, pos) {
    return this.damage & 4 || !node.sameMarkup(this.node) ? !1 : (this.updateInner(node, outerDeco, innerDeco, view, pos), !0);
  }
  updateInner(node, outerDeco, innerDeco, view, pos) {
    this.updateOuterDeco(outerDeco), this.node = node, this.innerDeco = innerDeco, this.contentDOM && this.updateChildren(view, pos + 1), this.damage = 0;
  }
  updateOuterDeco(outerDeco) {
    if (sameOuterDeco(outerDeco, this.outerDeco))
      return;
    let needsWrap = !isElt(this.nodeDOM), oldDOM = this.dom;
    this.dom = patchOuterDeco(this.dom, this.nodeDOM, computeOuterDeco(this.outerDeco, this.node, needsWrap), computeOuterDeco(outerDeco, this.node, needsWrap)), this.dom != oldDOM && (oldDOM.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = outerDeco;
  }
  // Mark this node as being the selected node.
  selectNode() {
    isElt(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
  }
  // Remove selected node marking from this node.
  deselectNode() {
    isElt(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
};
function docViewDesc(doc3, outerDeco, innerDeco, dom, view, prevOuterDeco) {
  prevOuterDeco ? patchOuterDeco(dom, dom, computeOuterDeco(prevOuterDeco, doc3, !1), computeOuterDeco(outerDeco, doc3, !1)) : applyOuterDeco(dom, outerDeco, doc3);
  let docView = new NodeViewDesc(void 0, doc3, outerDeco, innerDeco, dom, dom, dom);
  return docView.contentDOM && docView.updateChildren(view, 0), docView;
}
var TextViewDesc = class _TextViewDesc extends NodeViewDesc {
  constructor(parent, node, outerDeco, innerDeco, dom, nodeDOM) {
    super(parent, node, outerDeco, innerDeco, dom, null, nodeDOM);
  }
  parseRule() {
    let skip = this.nodeDOM.parentNode;
    for (; skip && skip != this.dom && !skip.pmIsDeco; )
      skip = skip.parentNode;
    return { skip: skip || !0 };
  }
  update(node, outerDeco, innerDeco, view) {
    return this.damage & 4 || this.damage && !this.inParent() || !node.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(outerDeco), (this.damage & 8 || node.text != this.node.text) && node.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = node.text, view.trackWrites == this.nodeDOM && (view.trackWrites = null)), this.node = node, this.damage = 0, !0);
  }
  inParent() {
    let parentDOM = this.parent.contentDOM;
    for (let n = this.nodeDOM; n; n = n.parentNode)
      if (n == parentDOM)
        return !0;
    return !1;
  }
  domFromPos(pos) {
    return { node: this.nodeDOM, offset: pos };
  }
  localPosFromDOM(dom, offset, bias) {
    return dom == this.nodeDOM ? this.posAtStart + Math.min(offset, this.node.text.length) : super.localPosFromDOM(dom, offset, bias);
  }
  ignoreMutation(mutation) {
    return !1;
  }
  slice(from2, to, _view) {
    let node = this.node.cut(from2, to), dom = document.createTextNode(node.text);
    return new _TextViewDesc(this.parent, node, this.outerDeco, this.innerDeco, dom, dom);
  }
  get domAtom() {
    return !1;
  }
  isText(text2) {
    return this.node.text == text2;
  }
}, BufferHackViewDesc = class extends ViewDesc {
  parseRule() {
    return { ignore: !0 };
  }
  matchesHack(nodeName) {
    return !this.damage && this.dom.nodeName == nodeName;
  }
  get domAtom() {
    return !0;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}, CustomNodeViewDesc = class extends NodeViewDesc {
  constructor(parent, node, outerDeco, innerDeco, dom, contentDOM, nodeDOM, spec) {
    super(parent, node, outerDeco, innerDeco, dom, contentDOM, nodeDOM), this.spec = spec;
  }
  // A custom `update` method gets to decide whether the update goes
  // through. If it does, and there's a `contentDOM` node, our logic
  // updates the children.
  update(node, outerDeco, innerDeco, view, pos) {
    if (this.damage & 4)
      return !1;
    if (this.spec.update && (this.node.type == node.type || this.spec.multiType)) {
      let result = this.spec.update(node, outerDeco, innerDeco);
      return result && this.updateInner(node, outerDeco, innerDeco, view, pos), result;
    } else return !this.contentDOM && !node.isLeaf ? !1 : super.update(node, outerDeco, innerDeco, view, pos);
  }
  selectNode() {
    this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
  }
  deselectNode() {
    this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
  stopEvent(event) {
    return this.spec.stopEvent ? this.spec.stopEvent(event) : !1;
  }
  ignoreMutation(mutation) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(mutation) : super.ignoreMutation(mutation);
  }
};
function renderDescs(parentDOM, descs, view) {
  let dom = parentDOM.firstChild, written = !1;
  for (let i = 0; i < descs.length; i++) {
    let desc = descs[i], childDOM = desc.dom;
    if (childDOM.parentNode == parentDOM) {
      for (; childDOM != dom; )
        dom = rm(dom), written = !0;
      dom = dom.nextSibling;
    } else
      written = !0, parentDOM.insertBefore(childDOM, dom);
    if (desc instanceof MarkViewDesc) {
      let pos = dom ? dom.previousSibling : parentDOM.lastChild;
      renderDescs(desc.contentDOM, desc.children, view), dom = pos ? pos.nextSibling : parentDOM.firstChild;
    }
  }
  for (; dom; )
    dom = rm(dom), written = !0;
  written && view.trackWrites == parentDOM && (view.trackWrites = null);
}
var OuterDecoLevel = function(nodeName) {
  nodeName && (this.nodeName = nodeName);
};
OuterDecoLevel.prototype = /* @__PURE__ */ Object.create(null);
var noDeco = [new OuterDecoLevel()];
function computeOuterDeco(outerDeco, node, needsWrap) {
  if (outerDeco.length == 0)
    return noDeco;
  let top = needsWrap ? noDeco[0] : new OuterDecoLevel(), result = [top];
  for (let i = 0; i < outerDeco.length; i++) {
    let attrs = outerDeco[i].type.attrs;
    if (attrs) {
      attrs.nodeName && result.push(top = new OuterDecoLevel(attrs.nodeName));
      for (let name in attrs) {
        let val = attrs[name];
        val != null && (needsWrap && result.length == 1 && result.push(top = new OuterDecoLevel(node.isInline ? "span" : "div")), name == "class" ? top.class = (top.class ? top.class + " " : "") + val : name == "style" ? top.style = (top.style ? top.style + ";" : "") + val : name != "nodeName" && (top[name] = val));
      }
    }
  }
  return result;
}
function patchOuterDeco(outerDOM, nodeDOM, prevComputed, curComputed) {
  if (prevComputed == noDeco && curComputed == noDeco)
    return nodeDOM;
  let curDOM = nodeDOM;
  for (let i = 0; i < curComputed.length; i++) {
    let deco = curComputed[i], prev = prevComputed[i];
    if (i) {
      let parent;
      prev && prev.nodeName == deco.nodeName && curDOM != outerDOM && (parent = curDOM.parentNode) && parent.nodeName.toLowerCase() == deco.nodeName || (parent = document.createElement(deco.nodeName), parent.pmIsDeco = !0, parent.appendChild(curDOM), prev = noDeco[0]), curDOM = parent;
    }
    patchAttributes(curDOM, prev || noDeco[0], deco);
  }
  return curDOM;
}
function patchAttributes(dom, prev, cur) {
  for (let name in prev)
    name != "class" && name != "style" && name != "nodeName" && !(name in cur) && dom.removeAttribute(name);
  for (let name in cur)
    name != "class" && name != "style" && name != "nodeName" && cur[name] != prev[name] && dom.setAttribute(name, cur[name]);
  if (prev.class != cur.class) {
    let prevList = prev.class ? prev.class.split(" ").filter(Boolean) : [], curList = cur.class ? cur.class.split(" ").filter(Boolean) : [];
    for (let i = 0; i < prevList.length; i++)
      curList.indexOf(prevList[i]) == -1 && dom.classList.remove(prevList[i]);
    for (let i = 0; i < curList.length; i++)
      prevList.indexOf(curList[i]) == -1 && dom.classList.add(curList[i]);
    dom.classList.length == 0 && dom.removeAttribute("class");
  }
  if (prev.style != cur.style) {
    if (prev.style) {
      let prop = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, m;
      for (; m = prop.exec(prev.style); )
        dom.style.removeProperty(m[1]);
    }
    cur.style && (dom.style.cssText += cur.style);
  }
}
function applyOuterDeco(dom, deco, node) {
  return patchOuterDeco(dom, dom, noDeco, computeOuterDeco(deco, node, !isElt(dom)));
}
function sameOuterDeco(a, b) {
  if (a.length != b.length)
    return !1;
  for (let i = 0; i < a.length; i++)
    if (!a[i].type.eq(b[i].type))
      return !1;
  return !0;
}
function rm(dom) {
  let next = dom.nextSibling;
  return dom.parentNode.removeChild(dom), next;
}
var ViewTreeUpdater = class {
  constructor(top, lock, view) {
    this.lock = lock, this.view = view, this.index = 0, this.stack = [], this.changed = !1, this.top = top, this.preMatch = preMatch(top.node.content, top);
  }
  // Destroy and remove the children between the given indices in
  // `this.top`.
  destroyBetween(start2, end) {
    if (start2 != end) {
      for (let i = start2; i < end; i++)
        this.top.children[i].destroy();
      this.top.children.splice(start2, end - start2), this.changed = !0;
    }
  }
  // Destroy all remaining children in `this.top`.
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  // Sync the current stack of mark descs with the given array of
  // marks, reusing existing mark descs when possible.
  syncToMarks(marks, inline2, view, parentIndex) {
    let keep = 0, depth = this.stack.length >> 1, maxKeep = Math.min(depth, marks.length);
    for (; keep < maxKeep && (keep == depth - 1 ? this.top : this.stack[keep + 1 << 1]).matchesMark(marks[keep]) && marks[keep].type.spec.spanning !== !1; )
      keep++;
    for (; keep < depth; )
      this.destroyRest(), this.top.damage = 0, this.index = this.stack.pop(), this.top = this.stack.pop(), depth--;
    for (; depth < marks.length; ) {
      this.stack.push(this.top, this.index + 1);
      let found2 = -1, scanTo = this.top.children.length;
      parentIndex < this.preMatch.index && (scanTo = Math.min(this.index + 3, scanTo));
      for (let i = this.index; i < scanTo; i++) {
        let next = this.top.children[i];
        if (next.matchesMark(marks[depth]) && !this.isLocked(next.dom)) {
          found2 = i;
          break;
        }
      }
      if (found2 < 0 && this.index < this.top.children.length) {
        let cur = this.top.children[this.index];
        cur instanceof MarkViewDesc && !(cur.damage & 4) && cur.mark.type == marks[depth].type && cur.spec.update && !this.isLocked(cur.dom) && cur.spec.update(marks[depth]) && (cur.mark = marks[depth], found2 = this.index, this.changed = !0);
      }
      if (found2 > -1)
        found2 > this.index && (this.changed = !0, this.destroyBetween(this.index, found2)), this.top = this.top.children[this.index];
      else {
        let markDesc = MarkViewDesc.create(this.top, marks[depth], inline2, view);
        this.top.children.splice(this.index, 0, markDesc), this.top = markDesc, this.changed = !0;
      }
      this.index = 0, depth++;
    }
  }
  // Try to find a node desc matching the given data. Skip over it and
  // return true when successful.
  findNodeMatch(node, outerDeco, innerDeco, index) {
    let found2 = -1, targetDesc;
    if (index >= this.preMatch.index && (targetDesc = this.preMatch.matches[index - this.preMatch.index]).parent == this.top && targetDesc.matchesNode(node, outerDeco, innerDeco))
      found2 = this.top.children.indexOf(targetDesc, this.index);
    else
      for (let i = this.index, e = Math.min(this.top.children.length, i + 5); i < e; i++) {
        let child = this.top.children[i];
        if (child.matchesNode(node, outerDeco, innerDeco) && !this.preMatch.matched.has(child)) {
          found2 = i;
          break;
        }
      }
    return found2 < 0 ? !1 : (this.destroyBetween(this.index, found2), this.index++, !0);
  }
  updateNodeAt(node, outerDeco, innerDeco, index, view, pos) {
    let child = this.top.children[index];
    return child.damage & 4 && child.dom == child.contentDOM && (child.damage = 2), child.update(node, outerDeco, innerDeco, view, pos) ? (this.destroyBetween(this.index, index), this.index++, !0) : !1;
  }
  findIndexWithChild(domNode) {
    for (; ; ) {
      let parent = domNode.parentNode;
      if (!parent)
        return -1;
      if (parent == this.top.contentDOM) {
        let desc = domNode.pmViewDesc;
        if (desc) {
          for (let i = this.index; i < this.top.children.length; i++)
            if (this.top.children[i] == desc)
              return i;
        }
        return -1;
      }
      domNode = parent;
    }
  }
  // Try to update the next node, if any, to the given data. Checks
  // pre-matches to avoid overwriting nodes that could still be used.
  updateNextNode(node, outerDeco, innerDeco, view, index, pos) {
    for (let i = this.index; i < this.top.children.length; i++) {
      let next = this.top.children[i];
      if (next instanceof NodeViewDesc) {
        let preMatch2 = this.preMatch.matched.get(next);
        if (preMatch2 != null && preMatch2 != index)
          return !1;
        let nextDOM = next.dom, updated, locked = this.isLocked(nextDOM) && !(node.isText && next.node && next.node.isText && next.nodeDOM.nodeValue == node.text && !(next.damage & 4) && sameOuterDeco(outerDeco, next.outerDeco));
        if (!locked && next.update(node, outerDeco, innerDeco, view, pos))
          return this.destroyBetween(this.index, i), next.dom != nextDOM && (this.changed = !0), this.index++, !0;
        if (!locked && (updated = this.recreateWrapper(next, node, outerDeco, innerDeco, view, pos)))
          return this.destroyBetween(this.index, i), this.top.children[this.index] = updated, updated.contentDOM && (updated.damage |= 2, updated.updateChildren(view, pos + 1), updated.damage = 0), this.changed = !0, this.index++, !0;
        break;
      }
    }
    return !1;
  }
  // When a node with content is replaced by a different node with
  // identical content, move over its children.
  recreateWrapper(next, node, outerDeco, innerDeco, view, pos) {
    if (next.damage & 3 || node.isAtom || !next.children.length || !next.node.content.eq(node.content) || !sameOuterDeco(outerDeco, next.outerDeco) || !innerDeco.eq(next.innerDeco))
      return null;
    let wrapper = NodeViewDesc.create(this.top, node, outerDeco, innerDeco, view, pos);
    if (wrapper.contentDOM) {
      wrapper.children = next.children, next.children = [];
      for (let ch of wrapper.children)
        ch.parent = wrapper;
    }
    return next.destroy(), wrapper;
  }
  // Insert the node as a newly created node desc.
  addNode(node, outerDeco, innerDeco, view, pos) {
    let desc = NodeViewDesc.create(this.top, node, outerDeco, innerDeco, view, pos);
    desc.contentDOM && desc.updateChildren(view, pos + 1), this.top.children.splice(this.index++, 0, desc), this.changed = !0;
  }
  placeWidget(widget, view, pos) {
    let next = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (next && next.matchesWidget(widget) && (widget == next.widget || !next.widget.type.toDOM.parentNode))
      this.index++;
    else {
      let desc = new WidgetViewDesc(this.top, widget, view, pos);
      this.top.children.splice(this.index++, 0, desc), this.changed = !0;
    }
  }
  // Make sure a textblock looks and behaves correctly in
  // contentEditable.
  addTextblockHacks() {
    let lastChild = this.top.children[this.index - 1], parent = this.top;
    for (; lastChild instanceof MarkViewDesc; )
      parent = lastChild, lastChild = parent.children[parent.children.length - 1];
    (!lastChild || // Empty textblock
    !(lastChild instanceof TextViewDesc) || /\n$/.test(lastChild.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(lastChild.node.text)) && ((safari || chrome2) && lastChild && lastChild.dom.contentEditable == "false" && this.addHackNode("IMG", parent), this.addHackNode("BR", this.top));
  }
  addHackNode(nodeName, parent) {
    if (parent == this.top && this.index < parent.children.length && parent.children[this.index].matchesHack(nodeName))
      this.index++;
    else {
      let dom = document.createElement(nodeName);
      nodeName == "IMG" && (dom.className = "ProseMirror-separator", dom.alt = ""), nodeName == "BR" && (dom.className = "ProseMirror-trailingBreak");
      let hack = new BufferHackViewDesc(this.top, [], dom, null);
      parent != this.top ? parent.children.push(hack) : parent.children.splice(this.index++, 0, hack), this.changed = !0;
    }
  }
  isLocked(node) {
    return this.lock && (node == this.lock || isElt(node) && node.contains(this.lock.parentNode));
  }
};
function preMatch(frag, parentDesc) {
  let curDesc = parentDesc, descI = curDesc.children.length, stack = [], fI = frag.childCount, matched = /* @__PURE__ */ new Map(), matches2 = [];
  outer: for (; fI > 0; ) {
    let desc;
    for (; ; )
      if (descI) {
        let next = curDesc.children[descI - 1];
        if (next instanceof MarkViewDesc)
          stack.push(descI - 1), curDesc = next, descI = next.children.length;
        else {
          desc = next, descI--;
          break;
        }
      } else {
        if (curDesc == parentDesc)
          break outer;
        descI = stack.pop(), curDesc = curDesc.parent;
      }
    let node = desc.node;
    if (node) {
      if (node != frag.child(fI - 1))
        break;
      --fI, matched.set(desc, fI), matches2.push(desc);
    }
  }
  return { index: fI, matched, matches: matches2.reverse() };
}
function compareSide(a, b) {
  return a.type.side - b.type.side;
}
function iterDeco(parent, deco, onWidget, onNode) {
  let locals = deco.locals(parent), offset = 0;
  if (locals.length == 0) {
    for (let i = 0; i < parent.childCount; i++) {
      let child = parent.child(i);
      onNode(child, locals, deco.forChild(offset, child), i), offset += child.nodeSize;
    }
    return;
  }
  let decoIndex = 0, active = [], restNode = null;
  for (let parentIndex = 0; ; ) {
    let widget, widgets;
    for (; decoIndex < locals.length && locals[decoIndex].to == offset; ) {
      let next = locals[decoIndex++];
      next.widget && (widget ? (widgets || (widgets = [widget])).push(next) : widget = next);
    }
    if (widget)
      if (widgets) {
        widgets.sort(compareSide);
        for (let i = 0; i < widgets.length; i++)
          onWidget(widgets[i], parentIndex, !!restNode);
      } else
        onWidget(widget, parentIndex, !!restNode);
    let child, index;
    if (restNode)
      index = -1, child = restNode, restNode = null;
    else if (parentIndex < parent.childCount)
      index = parentIndex, child = parent.child(parentIndex++);
    else
      break;
    for (let i = 0; i < active.length; i++)
      active[i].to <= offset && active.splice(i--, 1);
    for (; decoIndex < locals.length && locals[decoIndex].from <= offset && locals[decoIndex].to > offset; )
      active.push(locals[decoIndex++]);
    let end = offset + child.nodeSize;
    if (child.isText) {
      let cutAt = end;
      decoIndex < locals.length && locals[decoIndex].from < cutAt && (cutAt = locals[decoIndex].from);
      for (let i = 0; i < active.length; i++)
        active[i].to < cutAt && (cutAt = active[i].to);
      cutAt < end && (restNode = child.cut(cutAt - offset), child = child.cut(0, cutAt - offset), end = cutAt, index = -1);
    } else
      for (; decoIndex < locals.length && locals[decoIndex].to < end; )
        decoIndex++;
    let outerDeco = child.isInline && !child.isLeaf ? active.filter((d) => !d.inline) : active.slice();
    onNode(child, outerDeco, deco.forChild(offset, child), index), offset = end;
  }
}
function iosHacks(dom) {
  if (dom.nodeName == "UL" || dom.nodeName == "OL") {
    let oldCSS = dom.style.cssText;
    dom.style.cssText = oldCSS + "; list-style: square !important", window.getComputedStyle(dom).listStyle, dom.style.cssText = oldCSS;
  }
}
function findTextInFragment(frag, text2, from2, to) {
  for (let i = 0, pos = 0; i < frag.childCount && pos <= to; ) {
    let child = frag.child(i++), childStart = pos;
    if (pos += child.nodeSize, !child.isText)
      continue;
    let str = child.text;
    for (; i < frag.childCount; ) {
      let next = frag.child(i++);
      if (pos += next.nodeSize, !next.isText)
        break;
      str += next.text;
    }
    if (pos >= from2) {
      if (pos >= to && str.slice(to - text2.length - childStart, to - childStart) == text2)
        return to - text2.length;
      let found2 = childStart < to ? str.lastIndexOf(text2, to - childStart - 1) : -1;
      if (found2 >= 0 && found2 + text2.length + childStart >= from2)
        return childStart + found2;
      if (from2 == to && str.length >= to + text2.length - childStart && str.slice(to - childStart, to - childStart + text2.length) == text2)
        return to;
    }
  }
  return -1;
}
function replaceNodes(nodes, from2, to, view, replacement) {
  let result = [];
  for (let i = 0, off = 0; i < nodes.length; i++) {
    let child = nodes[i], start2 = off, end = off += child.size;
    start2 >= to || end <= from2 ? result.push(child) : (start2 < from2 && result.push(child.slice(0, from2 - start2, view)), replacement && (result.push(replacement), replacement = void 0), end > to && result.push(child.slice(to - start2, child.size, view)));
  }
  return result;
}
function moveSelectionBlock(state, dir) {
  let { $anchor, $head } = state.selection, $side = dir > 0 ? $anchor.max($head) : $anchor.min($head), $start = $side.parent.inlineContent ? $side.depth ? state.doc.resolve(dir > 0 ? $side.after() : $side.before()) : null : $side;
  return $start && Selection.findFrom($start, dir);
}
function apply(view, sel) {
  return view.dispatch(view.state.tr.setSelection(sel).scrollIntoView()), !0;
}
function selectHorizontally(view, dir, mods) {
  let sel = view.state.selection;
  if (sel instanceof TextSelection)
    if (mods.indexOf("s") > -1) {
      let { $head } = sel, node = $head.textOffset ? null : dir < 0 ? $head.nodeBefore : $head.nodeAfter;
      if (!node || node.isText || !node.isLeaf)
        return !1;
      let $newHead = view.state.doc.resolve($head.pos + node.nodeSize * (dir < 0 ? -1 : 1));
      return apply(view, new TextSelection(sel.$anchor, $newHead));
    } else if (sel.empty) {
      if (view.endOfTextblock(dir > 0 ? "forward" : "backward")) {
        let next = moveSelectionBlock(view.state, dir);
        return next && next instanceof NodeSelection ? apply(view, next) : !1;
      } else if (!mac2 || mods.indexOf("m") < 0) {
        let $head = sel.$head, node = $head.textOffset ? null : dir < 0 ? $head.nodeBefore : $head.nodeAfter, desc;
        if (!node || node.isText)
          return !1;
        let nodePos = dir < 0 ? $head.pos - node.nodeSize : $head.pos;
        return node.isAtom || (desc = view.docView.descAt(nodePos)) && !desc.contentDOM ? NodeSelection.isSelectable(node) ? apply(view, new NodeSelection(dir < 0 ? view.state.doc.resolve($head.pos - node.nodeSize) : $head)) : apply(view, new TextSelection(view.state.doc.resolve(dir < 0 ? nodePos : nodePos + node.nodeSize))) : !1;
      }
    } else return !1;
  else {
    if (sel instanceof NodeSelection && sel.node.isInline)
      return apply(view, new TextSelection(dir > 0 ? sel.$to : sel.$from));
    {
      let next = moveSelectionBlock(view.state, dir);
      return next ? apply(view, next) : !1;
    }
  }
}
function isIgnorable(dom, dir) {
  let desc = dom.pmViewDesc;
  return desc ? desc.size == 0 && (dir < 0 || dom.nextSibling || dom.nodeName != "BR") : isElt(dom) && dom.contentEditable == "false";
}
function skipIgnoredNodes(view, dir) {
  return dir < 0 ? skipIgnoredNodesBefore(view) : skipIgnoredNodesAfter(view);
}
function skipIgnoredNodesBefore(view) {
  let sel = view.domSel.readRange(), node = sel.focusNode, offset = sel.focusOffset;
  if (!node)
    return;
  let moveNode, moveOffset, force = !1;
  for (gecko && isElt(node) && offset < nodeSize(node) && isIgnorable(node.childNodes[offset], -1) && (force = !0); ; )
    if (offset > 0) {
      if (!isElt(node))
        break;
      let before = node.childNodes[offset - 1];
      if (isIgnorable(before, -1))
        moveNode = node, moveOffset = --offset;
      else if (isText(before))
        node = before, offset = node.nodeValue.length;
      else
        break;
    } else {
      if (isBlockNode(node))
        break;
      {
        let prev = node.previousSibling;
        for (; prev && isIgnorable(prev, -1); )
          moveNode = node.parentNode, moveOffset = domIndex(prev), prev = prev.previousSibling;
        if (prev)
          node = prev, offset = nodeSize(node);
        else {
          if (node = node.parentNode, node == view.dom)
            break;
          offset = 0;
        }
      }
    }
  force ? setSelFocus(view, node, offset) : moveNode && setSelFocus(view, moveNode, moveOffset);
}
function skipIgnoredNodesAfter(view) {
  let sel = view.domSel.readRange(), node = sel.focusNode, offset = sel.focusOffset;
  if (!node)
    return;
  let len = nodeSize(node), moveNode, moveOffset;
  for (; ; )
    if (offset < len) {
      if (!isElt(node))
        break;
      let after = node.childNodes[offset];
      if (isIgnorable(after, 1))
        moveNode = node, moveOffset = ++offset;
      else
        break;
    } else {
      if (isBlockNode(node))
        break;
      {
        let next = node.nextSibling;
        for (; next && isIgnorable(next, 1); )
          moveNode = next.parentNode, moveOffset = domIndex(next) + 1, next = next.nextSibling;
        if (next)
          node = next, offset = 0, len = nodeSize(node);
        else {
          if (node = node.parentNode, node == view.dom)
            break;
          offset = len = 0;
        }
      }
    }
  moveNode && setSelFocus(view, moveNode, moveOffset);
}
function isBlockNode(dom) {
  for (let scan = dom; scan; scan = scan.parentNode) {
    let desc = scan.pmViewDesc;
    if (desc)
      return desc.node ? desc.node.isBlock : !1;
  }
  return !1;
}
function setSelFocus(view, node, offset) {
  if (!isText(node)) {
    let before, after;
    (after = textNodeAfter(node, offset)) ? (node = after, offset = 0) : (before = textNodeBefore(node, offset)) && (node = before, offset = before.nodeValue.length);
  }
  let sel = view.domSelection(), range = view.domSel.readRange();
  if (!sel)
    return;
  selectionCollapsed(range) ? sel.collapse(node, offset) : sel.extend && (sel.collapse(range.anchorNode, range.anchorOffset), sel.extend(node, offset)), view.domSel.ignore();
  let { state } = view;
  setTimeout(() => {
    view.state == state && view.domSel.sync();
  }, 50);
}
function findDirection(view, pos) {
  let $pos = view.state.doc.resolve(pos);
  if (!(chrome2 || windows) && $pos.parent.inlineContent) {
    let coords = view.coordsAtPos(pos);
    if (pos > $pos.start()) {
      let before = view.coordsAtPos(pos - 1), mid = (before.top + before.bottom) / 2;
      if (mid > coords.top && mid < coords.bottom && Math.abs(before.left - coords.left) > 1)
        return before.left < coords.left ? "ltr" : "rtl";
    }
    if (pos < $pos.end()) {
      let after = view.coordsAtPos(pos + 1), mid = (after.top + after.bottom) / 2;
      if (mid > coords.top && mid < coords.bottom && Math.abs(after.left - coords.left) > 1)
        return after.left > coords.left ? "ltr" : "rtl";
    }
  }
  let block = view.dom;
  for (let d = $pos.depth; d > 0; d--)
    if ($pos.node(d).isBlock) {
      block = view.nodeDOM($pos.before(d)) || block;
      break;
    }
  return getComputedStyle(block).direction == "rtl" ? "rtl" : "ltr";
}
function selectVertically(view, dir, mods) {
  let sel = view.state.selection;
  if (sel instanceof TextSelection && !sel.empty || mods.indexOf("s") > -1 || mac2 && mods.indexOf("m") > -1)
    return !1;
  let { $from, $to } = sel;
  if (!$from.parent.inlineContent || view.endOfTextblock(dir < 0 ? "up" : "down")) {
    let next = moveSelectionBlock(view.state, dir);
    if (next && next instanceof NodeSelection)
      return apply(view, next);
  }
  if (!$from.parent.inlineContent) {
    let side = dir < 0 ? $from : $to, beyond = sel instanceof AllSelection ? Selection.near(side, dir) : Selection.findFrom(side, dir);
    return beyond ? apply(view, beyond) : !1;
  }
  return !1;
}
function stopNativeHorizontalDelete(view, dir) {
  if (!(view.state.selection instanceof TextSelection))
    return !0;
  let { $head, $anchor, empty: empty2 } = view.state.selection;
  if (!$head.sameParent($anchor))
    return !0;
  if (!empty2)
    return !1;
  if (view.endOfTextblock(dir > 0 ? "forward" : "backward"))
    return !0;
  let nextNode = !$head.textOffset && (dir < 0 ? $head.nodeBefore : $head.nodeAfter);
  if (nextNode && !nextNode.isText) {
    let tr2 = view.state.tr;
    return dir < 0 ? tr2.delete($head.pos - nextNode.nodeSize, $head.pos) : tr2.delete($head.pos, $head.pos + nextNode.nodeSize), view.dispatch(tr2), !0;
  }
  return !1;
}
function switchEditable(view, node, state) {
  view.domObserver.stopped(() => node.contentEditable = state);
}
function safariDownArrowBug(view) {
  if (!safari || view.state.selection.$head.parentOffset > 0)
    return !1;
  let { focusNode, focusOffset } = view.domSel.readRange();
  if (focusNode && isElt(focusNode) && focusOffset == 0 && focusNode.firstChild && isElt(focusNode.firstChild) && focusNode.firstChild.contentEditable == "false") {
    let child = focusNode.firstChild;
    switchEditable(view, child, "true"), setTimeout(() => switchEditable(view, child, "false"), 20);
  }
  return !1;
}
function getMods(event) {
  let result = "";
  return event.ctrlKey && (result += "c"), event.metaKey && (result += "m"), event.altKey && (result += "a"), event.shiftKey && (result += "s"), result;
}
function captureKeyDown(view, event) {
  let code = event.keyCode, mods = getMods(event);
  if (code == 8 || mac2 && code == 72 && mods == "c")
    return stopNativeHorizontalDelete(view, -1) || skipIgnoredNodes(view, -1);
  if (code == 46 && !event.shiftKey || mac2 && code == 68 && mods == "c")
    return stopNativeHorizontalDelete(view, 1) || skipIgnoredNodes(view, 1);
  if (code == 13 || code == 27)
    return !0;
  if (code == 37 || mac2 && code == 66 && mods == "c") {
    let dir = code == 37 ? findDirection(view, view.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return selectHorizontally(view, dir, mods) || skipIgnoredNodes(view, dir);
  } else if (code == 39 || mac2 && code == 70 && mods == "c") {
    let dir = code == 39 ? findDirection(view, view.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return selectHorizontally(view, dir, mods) || skipIgnoredNodes(view, dir);
  } else {
    if (code == 38 || mac2 && code == 80 && mods == "c")
      return selectVertically(view, -1, mods) || skipIgnoredNodes(view, -1);
    if (code == 40 || mac2 && code == 78 && mods == "c")
      return safariDownArrowBug(view) || selectVertically(view, 1, mods) || skipIgnoredNodes(view, 1);
    if (mods == (mac2 ? "m" : "c") && (code == 66 || code == 73 || code == 89 || code == 90))
      return !0;
  }
  return !1;
}
function serializeForClipboard(view, slice2) {
  view.someProp("transformCopied", (f) => {
    slice2 = f(slice2, view);
  });
  let context = [], { content, openStart, openEnd } = slice2;
  for (; openStart > 1 && openEnd > 1 && content.childCount == 1 && content.firstChild.childCount == 1; ) {
    openStart--, openEnd--;
    let node = content.firstChild;
    context.push(node.type.name, node.attrs != node.type.defaultAttrs ? node.attrs : null), content = node.content;
  }
  let serializer = view.someProp("clipboardSerializer") || DOMSerializer.fromSchema(view.state.schema), doc3 = detachedDoc(), wrap2 = doc3.createElement("div");
  wrap2.appendChild(serializer.serializeFragment(content, { document: doc3 }));
  let firstChild = wrap2.firstChild, needsWrap, wrappers = 0;
  for (; firstChild && isElt(firstChild) && (needsWrap = wrapMap[firstChild.nodeName.toLowerCase()]); ) {
    for (let i = needsWrap.length - 1; i >= 0; i--) {
      let wrapper = doc3.createElement(needsWrap[i]);
      for (; wrap2.firstChild; )
        wrapper.appendChild(wrap2.firstChild);
      wrap2.appendChild(wrapper), wrappers++;
    }
    firstChild = wrap2.firstChild;
  }
  firstChild && isElt(firstChild) && firstChild.setAttribute("data-pm-slice", `${openStart} ${openEnd}${wrappers ? ` -${wrappers}` : ""} ${JSON.stringify(context)}`);
  let text2 = view.someProp("clipboardTextSerializer", (f) => f(slice2, view)) || slice2.content.textBetween(0, slice2.content.size, `

`);
  return { dom: wrap2, text: text2, slice: slice2 };
}
function parseFromClipboard(view, text2, html, plainText, $context) {
  let inCode = $context.parent.type.spec.code, dom, slice2;
  if (!html && !text2)
    return null;
  let asText = !!text2 && (plainText || inCode || !html);
  if (asText) {
    if (view.someProp("transformPastedText", (f) => {
      text2 = f(text2, inCode || plainText, view);
    }), inCode)
      return slice2 = new Slice(Fragment.from(view.state.schema.text(text2.replace(/\r\n?/g, `
`))), 0, 0), view.someProp("transformPasted", (f) => {
        slice2 = f(slice2, view, !0);
      }), slice2;
    let parsed = view.someProp("clipboardTextParser", (f) => f(text2, $context, plainText, view));
    if (parsed)
      slice2 = parsed;
    else {
      let marks = $context.marks(), { schema } = view.state, serializer = DOMSerializer.fromSchema(schema);
      dom = document.createElement("div"), text2.split(/(?:\r\n?|\n)+/).forEach((block) => {
        let p = dom.appendChild(document.createElement("p"));
        block && p.appendChild(serializer.serializeNode(schema.text(block, marks)));
      });
    }
  } else
    view.someProp("transformPastedHTML", (f) => {
      html = f(html, view);
    }), dom = readHTML(html), webkit && restoreReplacedSpaces(dom);
  let contextNode = dom && dom.querySelector("[data-pm-slice]"), sliceData = contextNode && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(contextNode.getAttribute("data-pm-slice") || "");
  if (sliceData && sliceData[3])
    for (let i = +sliceData[3]; i > 0; i--) {
      let child = dom.firstChild;
      for (; child && !isElt(child); )
        child = child.nextSibling;
      if (!child)
        break;
      dom = child;
    }
  if (slice2 || (slice2 = (view.someProp("clipboardParser") || view.someProp("domParser") || DOMParser.fromSchema(view.state.schema)).parseSlice(dom, {
    preserveWhitespace: !!(asText || sliceData),
    context: $context,
    ruleFromNode(dom2) {
      return dom2.nodeName == "BR" && !dom2.nextSibling && dom2.parentNode && !inlineParents.test(dom2.parentNode.nodeName) ? { ignore: !0 } : null;
    }
  })), sliceData)
    slice2 = addContext(closeSlice(slice2, +sliceData[1], +sliceData[2]), sliceData[4]);
  else if (slice2 = Slice.maxOpen(normalizeSiblings(slice2.content, $context), !0), slice2.openStart || slice2.openEnd) {
    let openStart = 0, openEnd = 0;
    for (let node = slice2.content.firstChild; openStart < slice2.openStart && !node.type.spec.isolating; openStart++, node = node.firstChild)
      ;
    for (let node = slice2.content.lastChild; openEnd < slice2.openEnd && !node.type.spec.isolating; openEnd++, node = node.lastChild)
      ;
    slice2 = closeSlice(slice2, openStart, openEnd);
  }
  return view.someProp("transformPasted", (f) => {
    slice2 = f(slice2, view, plainText);
  }), slice2;
}
var inlineParents = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function normalizeSiblings(fragment, $context) {
  if (fragment.childCount < 2)
    return fragment;
  for (let d = $context.depth; d >= 0; d--) {
    let match = $context.node(d).contentMatchAt($context.index(d)), lastWrap, result = [];
    if (fragment.forEach((node) => {
      if (!result)
        return;
      let wrap2 = match.findWrapping(node.type), inLast;
      if (!wrap2)
        return result = null;
      if (inLast = result.length && lastWrap.length && addToSibling(wrap2, lastWrap, node, result[result.length - 1], 0))
        result[result.length - 1] = inLast;
      else {
        result.length && (result[result.length - 1] = closeRight(result[result.length - 1], lastWrap.length));
        let wrapped = withWrappers(node, wrap2);
        result.push(wrapped), match = match.matchType(wrapped.type), lastWrap = wrap2;
      }
    }), result)
      return Fragment.from(result);
  }
  return fragment;
}
function withWrappers(node, wrap2, from2 = 0) {
  for (let i = wrap2.length - 1; i >= from2; i--)
    node = wrap2[i].create(null, Fragment.from(node));
  return node;
}
function addToSibling(wrap2, lastWrap, node, sibling, depth) {
  if (depth < wrap2.length && depth < lastWrap.length && wrap2[depth] == lastWrap[depth]) {
    let inner = addToSibling(wrap2, lastWrap, node, sibling.lastChild, depth + 1);
    if (inner)
      return sibling.copy(sibling.content.replaceChild(sibling.childCount - 1, inner));
    if (sibling.contentMatchAt(sibling.childCount).matchType(depth == wrap2.length - 1 ? node.type : wrap2[depth + 1]))
      return sibling.copy(sibling.content.append(Fragment.from(withWrappers(node, wrap2, depth + 1))));
  }
}
function closeRight(node, depth) {
  if (depth == 0)
    return node;
  let fragment = node.content.replaceChild(node.childCount - 1, closeRight(node.lastChild, depth - 1)), fill = node.contentMatchAt(node.childCount).fillBefore(Fragment.empty, !0);
  return node.copy(fragment.append(fill));
}
function closeRange(fragment, side, from2, to, depth, openEnd) {
  let node = side < 0 ? fragment.firstChild : fragment.lastChild, inner = node.content;
  return fragment.childCount > 1 && (openEnd = 0), depth < to - 1 && (inner = closeRange(inner, side, from2, to, depth + 1, openEnd)), depth >= from2 && (inner = side < 0 ? node.contentMatchAt(0).fillBefore(inner, openEnd <= depth).append(inner) : inner.append(node.contentMatchAt(node.childCount).fillBefore(Fragment.empty, !0))), fragment.replaceChild(side < 0 ? 0 : fragment.childCount - 1, node.copy(inner));
}
function closeSlice(slice2, openStart, openEnd) {
  return openStart < slice2.openStart && (slice2 = new Slice(closeRange(slice2.content, -1, openStart, slice2.openStart, 0, slice2.openEnd), openStart, slice2.openEnd)), openEnd < slice2.openEnd && (slice2 = new Slice(closeRange(slice2.content, 1, openEnd, slice2.openEnd, 0, 0), slice2.openStart, openEnd)), slice2;
}
var wrapMap = {
  thead: ["table"],
  tbody: ["table"],
  tfoot: ["table"],
  caption: ["table"],
  colgroup: ["table"],
  col: ["table", "colgroup"],
  tr: ["table", "tbody"],
  td: ["table", "tbody", "tr"],
  th: ["table", "tbody", "tr"]
};
function detachedDoc() {
  return document.implementation.createHTMLDocument("title");
}
var _policy = null;
function maybeWrapTrusted(html) {
  let trustedTypes = window.trustedTypes;
  if (!trustedTypes)
    return html;
  if (!_policy) {
    if (_policy = trustedTypes.defaultPolicy)
      try {
        return _policy.createHTML(html);
      } catch {
      }
    _policy = trustedTypes.createPolicy("ProseMirrorClipboard", { createHTML: (s) => s });
  }
  return _policy.createHTML(html);
}
function readHTML(html) {
  let metas = /^(\s*<meta [^>]*>)*/.exec(html);
  metas && (html = html.slice(metas[0].length));
  let doc3 = detachedDoc(), elt = doc3.body, firstTag = /<([a-z][^>\s]+)/i.exec(html), wrap2;
  if ((wrap2 = firstTag && wrapMap[firstTag[1].toLowerCase()]) && (html = wrap2.map((n) => "<" + n + ">").join("") + html + wrap2.map((n) => "</" + n + ">").reverse().join("")), elt.innerHTML = maybeWrapTrusted(html), wrap2)
    for (let i = 0; i < wrap2.length; i++)
      elt = elt.querySelector(wrap2[i]) || elt;
  for (let i = 0; i < doc3.styleSheets.length; i++) {
    let style2 = doc3.styleSheets[i];
    for (let j2 = 0; j2 < style2.rules.length; j2++) {
      let rule = style2.rules[j2];
      if (rule instanceof CSSStyleRule) {
        let matches2 = elt.querySelectorAll(rule.selectorText);
        for (let k = 0; k < matches2.length; k++)
          matches2[k].style.cssText += rule.style.cssText;
      }
    }
  }
  return elt;
}
function restoreReplacedSpaces(dom) {
  let nodes = dom.querySelectorAll(chrome2 ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let i = 0; i < nodes.length; i++) {
    let node = nodes[i];
    node.childNodes.length == 1 && node.textContent == "\xA0" && node.parentNode && node.parentNode.replaceChild(dom.ownerDocument.createTextNode(" "), node);
  }
}
function addContext(slice2, context) {
  if (!slice2.size)
    return slice2;
  let schema = slice2.content.firstChild.type.schema, array;
  try {
    array = JSON.parse(context);
  } catch {
    return slice2;
  }
  let { content, openStart, openEnd } = slice2;
  for (let i = array.length - 2; i >= 0; i -= 2) {
    let type = schema.nodes[array[i]];
    if (!type || type.hasRequiredAttrs() || !type.createAndFill(null, content))
      break;
    try {
      content = Fragment.from(type.create(array[i + 1], content));
    } catch {
      break;
    }
    openStart++, openEnd++;
  }
  return new Slice(content, openStart, openEnd);
}
var StoredDOMSel = class _StoredDOMSel {
  constructor(anchorNode, anchorOffset, focusNode, focusOffset) {
    this.anchorNode = anchorNode, this.anchorOffset = anchorOffset, this.focusNode = focusNode, this.focusOffset = focusOffset;
  }
  static from(range) {
    return range instanceof _StoredDOMSel ? range : new _StoredDOMSel(range.anchorNode, range.anchorOffset, range.focusNode, range.focusOffset);
  }
  eq(sel) {
    return sel.anchorNode == this.anchorNode && sel.anchorOffset == this.anchorOffset && sel.focusNode == this.focusNode && sel.focusOffset == this.focusOffset;
  }
};
StoredDOMSel.null = new StoredDOMSel(null, 0, null, 0);
var DOMSelState = class {
  constructor(view) {
    this.view = view, this.range = StoredDOMSel.null, this.active = !1, this.synced = !1, this.suppress = !1, this.currentDocument = null, this.onSelectionChange = this.onSelectionChange.bind(this);
  }
  ensureListener() {
    let doc3 = this.view.dom.ownerDocument;
    doc3 != this.currentDocument && (this.currentDocument && this.currentDocument.removeEventListener("selectionchange", this.onSelectionChange), this.currentDocument = doc3, doc3.addEventListener("selectionchange", this.onSelectionChange));
  }
  destroy() {
    this.currentDocument && (this.currentDocument.removeEventListener("selectionchange", this.onSelectionChange), this.currentDocument = null), this.active = !1, this.range = StoredDOMSel.null;
  }
  suppressChanges() {
    this.suppress = !0, setTimeout(() => this.suppress = !1, 50);
  }
  onSelectionChange() {
    if (this.suppress && this.view.hasFocus())
      return this.sync();
    this.read() && this.view.domObserver.flush(!1);
  }
  // Reads the active range from the DOM, if any.
  readRange() {
    let { view } = this, sel = view.dom.isConnected !== !1 && view.domSelection();
    return sel ? safari && view.root.nodeType === 11 && deepActiveElement(view.dom.ownerDocument) == view.dom ? StoredDOMSel.from(safariShadowSelectionRange(view, sel) || sel) : StoredDOMSel.from(sel) : StoredDOMSel.null;
  }
  read() {
    this.ensureListener();
    let sel = hasFocusAndSelection(this.view);
    if (!sel) {
      this.active = !1, this.range = StoredDOMSel.null;
      return;
    }
    return this.active = !0, this.range.eq(sel) ? !1 : (this.range = sel, this.synced = !1, !0);
  }
  // Sync the DOM selection to the state selection
  sync(force = !1) {
    let { view } = this;
    view.docView && (this.ensureListener(), view.domObserver.stopped(() => {
      syncNodeSelection(view, view.state.selection);
      let sel = view.state.selection;
      if (view.input.mouseSelecting || editorOwnsSelection(view)) {
        let { desc, start: start2 } = innerViewDesc(view.docView, sel.from, sel.to, 0);
        view.cursorWrapper ? selectCursorWrapper(view) : desc instanceof CustomNodeViewDesc && desc.spec.setSelection ? desc.spec.setSelection(sel.anchor - start2, sel.head - start2, view.root) : selectionToDOM(view, force, desc, start2), this.synced = this.active = !0;
      }
      sel.visible == view.dom.classList.contains("ProseMirror-hideselection") && (sel.visible ? view.dom.classList.remove("ProseMirror-hideselection") : (view.dom.classList.add("ProseMirror-hideselection"), removeClassOnSelectionChange(view))), this.range = this.readRange();
    }));
  }
  ignore(sel = this.readRange()) {
    this.range = StoredDOMSel.from(sel), this.synced = !0;
  }
  // Called when the editor is blurred
  deactivate() {
    this.range = StoredDOMSel.null, this.active = this.synced = !1;
  }
};
function safariShadowSelectionRange(view, selection) {
  if (selection.getComposedRanges) {
    let range = selection.getComposedRanges({ shadowRoots: [view.root] })[0];
    if (range)
      return rangeToSelectionRange(view, range);
  }
  let found2;
  function read(event) {
    event.preventDefault(), event.stopImmediatePropagation(), found2 = event.getTargetRanges()[0];
  }
  return view.dom.addEventListener("beforeinput", read, !0), document.execCommand("indent"), view.dom.removeEventListener("beforeinput", read, !0), found2 ? rangeToSelectionRange(view, found2) : null;
}
function rangeToSelectionRange(view, range) {
  let anchorNode = range.startContainer, anchorOffset = range.startOffset, focusNode = range.endContainer, focusOffset = range.endOffset, currentAnchor = view.domAtPos(view.state.selection.anchor);
  return isEquivalentPosition(currentAnchor.node, currentAnchor.offset, focusNode, focusOffset) && ([anchorNode, anchorOffset, focusNode, focusOffset] = [focusNode, focusOffset, anchorNode, anchorOffset]), new StoredDOMSel(anchorNode, anchorOffset, focusNode, focusOffset);
}
function selectionFromDOM(view, domSel, origin = null) {
  let doc3 = view.state.doc;
  if (!domSel.focusNode)
    return null;
  let nearestDesc = view.docView.nearestDesc(domSel.focusNode), inWidget = nearestDesc && nearestDesc.size == 0, head = view.docView.posFromDOM(domSel.focusNode, domSel.focusOffset, 1);
  if (head < 0)
    return null;
  let $head = doc3.resolve(head), anchor, selection;
  if (selectionCollapsed(domSel)) {
    for (anchor = head; nearestDesc && !nearestDesc.node; )
      nearestDesc = nearestDesc.parent;
    if (nearestDesc && nearestDesc.node.isAtom && NodeSelection.isSelectable(nearestDesc.node) && nearestDesc.parent && !(nearestDesc.node.isInline && isOnEdge(domSel.focusNode, domSel.focusOffset, nearestDesc.dom))) {
      let pos = nearestDesc.posBefore;
      selection = new NodeSelection(head == pos ? $head : doc3.resolve(pos));
    } else if (gecko && origin == "key" && head > view.state.selection.to && isElt(domSel.focusNode) && domSel.focusOffset == domSel.focusNode.childNodes.length && nearestDesc && nearestDesc.posAtStart > view.state.selection.to)
      for (let scan = domSel.focusNode; ; scan = scan.parentNode) {
        if (getComputedStyle(scan).overflow != "visible") {
          selection = Selection.findFrom(doc3.resolve(nearestDesc.posAtStart), 1);
          break;
        }
        if (scan == nearestDesc.dom || scan.nextSibling || !scan.parentNode || !isElt(scan.parentNode))
          break;
      }
  } else {
    if (domSel instanceof view.dom.ownerDocument.defaultView.Selection && domSel.rangeCount > 1) {
      let min = head, max = head;
      for (let i = 0; i < domSel.rangeCount; i++) {
        let range = domSel.getRangeAt(i);
        min = Math.min(min, view.docView.posFromDOM(range.startContainer, range.startOffset, 1)), max = Math.max(max, view.docView.posFromDOM(range.endContainer, range.endOffset, -1));
      }
      if (min < 0)
        return null;
      [anchor, head] = max == view.state.selection.anchor ? [max, min] : [min, max], $head = doc3.resolve(head);
    } else
      anchor = view.docView.posFromDOM(domSel.anchorNode, domSel.anchorOffset, 1);
    if (anchor < 0)
      return null;
  }
  let $anchor = doc3.resolve(anchor);
  if (!selection) {
    let bias = origin == "pointer" || view.state.selection.head < $head.pos && !inWidget ? 1 : -1;
    selection = selectionBetween(view, $anchor, $head, bias);
  }
  return selection;
}
function editorOwnsSelection(view) {
  return view.editable ? view.hasFocus() : hasSelection(view, view.domSel.readRange()) && (!document.activeElement || document.activeElement.contains(view.dom));
}
function selectionToDOM(view, force, desc, start2) {
  let sel = view.state.selection, { anchor, head } = sel, resetEditableFrom, resetEditableTo;
  brokenSelectBetweenUneditable && !(sel instanceof TextSelection) && (sel.$from.parent.inlineContent || (resetEditableFrom = temporarilyEditableNear(view, sel.from)), !sel.empty && !sel.$from.parent.inlineContent && (resetEditableTo = temporarilyEditableNear(view, sel.to)));
  let anchorDOM = desc.domFromPos(anchor - start2, anchor > start2 ? -1 : 1), headDOM = head == anchor ? anchorDOM : desc.domFromPos(head - start2, head > start2 ? -1 : 1);
  setSelection(anchor, head, anchorDOM, headDOM, view, force), brokenSelectBetweenUneditable && (resetEditableFrom && resetEditable(resetEditableFrom), resetEditableTo && resetEditable(resetEditableTo));
}
function innerViewDesc(desc, from2, to, start2 = 0) {
  for (let i = 0, off = start2; i < desc.children.length; i++) {
    let child = desc.children[i], end = off + child.size;
    if (from2 > off && to < end)
      return innerViewDesc(child, from2, to, off + child.border);
    off = end;
  }
  return { desc, start: start2 };
}
function setSelection(anchor, head, anchorDOM, headDOM, view, force) {
  let brKludge = !1;
  if ((gecko || safari) && anchor == head) {
    let { node, offset } = anchorDOM;
    if (isText(node)) {
      if (brKludge = !!(offset && node.nodeValue[offset - 1] == `
`), brKludge && offset == node.nodeValue.length)
        for (let scan = node, after; scan; scan = scan.parentNode) {
          if (after = scan.nextSibling) {
            after.nodeName == "BR" && (anchorDOM = headDOM = { node: after.parentNode, offset: domIndex(after) + 1 });
            break;
          }
          let desc = scan.pmViewDesc;
          if (desc && desc.node && desc.node.isBlock)
            break;
        }
    } else {
      let prev = node.childNodes[offset - 1];
      brKludge = prev && (prev.nodeName == "BR" || prev.contentEditable == "false");
    }
  }
  let selRange = view.domSel.readRange();
  if (gecko && selRange.focusNode && selRange.focusNode != headDOM.node && isElt(selRange.focusNode)) {
    let after = selRange.focusNode.childNodes[selRange.focusOffset];
    after && after.contentEditable == "false" && (force = !0);
  }
  if (!(force || brKludge && safari) && isEquivalentPosition(anchorDOM.node, anchorDOM.offset, selRange.anchorNode, selRange.anchorOffset) && isEquivalentPosition(headDOM.node, headDOM.offset, selRange.focusNode, selRange.focusOffset))
    return;
  let domSel = view.domSelection(), mouse = view.input.mouseSelecting;
  if (mouse && mouse.affinity && anchor == head && mouse.pos == anchor) {
    let { affinity } = mouse, { node, offset } = headDOM, targetNode, targetOffset = 0;
    if (isText(node) && (affinity > 0 ? offset < nodeSize(node) : offset > 0) ? (targetNode = node, targetOffset = offset + affinity) : (targetNode = (affinity > 0 ? textNodeAfter : textNodeBefore)(node, offset), targetNode && (targetOffset = affinity > 0 ? 1 : targetNode.nodeValue.length - 1)), targetNode) {
      domSel.collapse(targetNode, targetOffset), domSel.modify("move", affinity > 0 ? "backward" : "forward", "lineboundary");
      let { focusNode, focusOffset } = domSel;
      if (safari && view.root.nodeType == 11) {
        let ranges = domSel.getComposedRanges({ shadowRoots: [view.root] });
        ranges.length && (focusNode = ranges[0].startContainer, focusOffset = ranges[0].startOffset);
      }
      if (isEquivalentPosition(node, offset, focusNode, focusOffset))
        return;
    }
  }
  writeSelection(domSel, {
    focusNode: headDOM.node,
    focusOffset: headDOM.offset,
    anchorNode: anchorDOM.node,
    anchorOffset: anchorDOM.offset
  });
}
var brokenSelectBetweenUneditable = safari || chrome2 && chrome_version < 63;
function temporarilyEditableNear(view, pos) {
  let { node, offset } = view.docView.domFromPos(pos, 0), after = offset < node.childNodes.length ? node.childNodes[offset] : null, before = offset ? node.childNodes[offset - 1] : null;
  if (safari && after && after.contentEditable == "false")
    return setEditable(after);
  if ((!after || after.contentEditable == "false") && (!before || before.contentEditable == "false")) {
    if (after)
      return setEditable(after);
    if (before)
      return setEditable(before);
  }
}
function setEditable(element) {
  return element.contentEditable = "true", safari && element.draggable && (element.draggable = !1, element.wasDraggable = !0), element;
}
function resetEditable(element) {
  element.contentEditable = "false", element.wasDraggable && (element.draggable = !0, element.wasDraggable = null);
}
function removeClassOnSelectionChange(view) {
  let doc3 = view.dom.ownerDocument;
  doc3.removeEventListener("selectionchange", view.input.hideSelectionGuard);
  let domSel = view.domSel.readRange(), node = domSel.anchorNode, offset = domSel.anchorOffset;
  doc3.addEventListener("selectionchange", view.input.hideSelectionGuard = () => {
    (domSel.anchorNode != node || domSel.anchorOffset != offset) && (doc3.removeEventListener("selectionchange", view.input.hideSelectionGuard), setTimeout(() => {
      (!editorOwnsSelection(view) || view.state.selection.visible) && view.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function selectCursorWrapper(view) {
  let domSel = view.domSelection();
  if (!domSel)
    return;
  let node = view.cursorWrapper.dom;
  node.nodeName == "IMG" ? domSel.collapse(node.parentNode, domIndex(node) + 1) : domSel.collapse(node, 0);
}
function syncNodeSelection(view, sel) {
  if (sel instanceof NodeSelection) {
    let desc = view.docView.descAt(sel.from);
    desc != view.lastSelectedViewDesc && (clearNodeSelection(view), desc && desc.selectNode(), view.lastSelectedViewDesc = desc);
  } else
    clearNodeSelection(view);
}
function clearNodeSelection(view) {
  view.lastSelectedViewDesc && (view.lastSelectedViewDesc.parent && view.lastSelectedViewDesc.deselectNode(), view.lastSelectedViewDesc = void 0);
}
function selectionBetween(view, $anchor, $head, bias) {
  let sel = view.someProp("createSelectionBetween", (f) => f(view, $anchor, $head)) || TextSelection.between($anchor, $head, bias);
  return view.someProp("adjustSelectionFromDOM", (f) => {
    sel = f(view, sel);
  }), sel;
}
function hasFocusAndSelection(view) {
  if (view.editable && !view.hasFocus())
    return null;
  let sel = view.domSel.readRange();
  return sel && hasSelection(view, sel) ? sel : null;
}
function hasSelection(view, sel) {
  if (!sel.anchorNode)
    return !1;
  try {
    return contains(view.dom, sel.anchorNode) && (view.editable || contains(view.dom, sel.focusNode));
  } catch {
    return !1;
  }
}
var handlers = {}, editHandlers = {}, passiveHandlers = { touchstart: !0, touchmove: !0 }, InputState = class {
  constructor() {
    this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastKeyDispatched = !1, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.mouseSelecting = null, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
  }
};
function initInput(view) {
  for (let event in handlers) {
    let handler = handlers[event];
    view.dom.addEventListener(event, view.input.eventHandlers[event] = (event2) => {
      eventBelongsToView(view, event2) && (view.input.composing && (event2.type == "keydown" || event2.type == "beforeinput") && event2.isComposing === !1 && leaveComposition(view, !0), !runCustomHandler(view, event2) && (view.editable || !(event2.type in editHandlers)) && handler(view, event2));
    }, passiveHandlers[event] ? { passive: !0 } : void 0);
  }
  safari && view.dom.addEventListener("input", () => null), ensureListeners(view);
}
function setSelectionOrigin(view, origin) {
  view.input.lastSelectionOrigin = origin, view.input.lastSelectionTime = Date.now();
}
function destroyInput(view) {
  view.input.mouseDown && view.input.mouseDown.done(), view.domObserver.stop();
  for (let type in view.input.eventHandlers)
    view.dom.removeEventListener(type, view.input.eventHandlers[type]);
  clearTimeout(view.input.composingTimeout), clearTimeout(view.input.lastIOSEnterFallbackTimeout);
}
function ensureListeners(view) {
  view.someProp("handleDOMEvents", (currentHandlers) => {
    for (let type in currentHandlers)
      view.input.eventHandlers[type] || view.dom.addEventListener(type, view.input.eventHandlers[type] = (event) => runCustomHandler(view, event));
  });
}
function runCustomHandler(view, event) {
  return view.someProp("handleDOMEvents", (handlers2) => {
    let handler = handlers2[event.type];
    return handler ? handler(view, event) || event.defaultPrevented : !1;
  });
}
function eventBelongsToView(view, event) {
  if (!event.bubbles)
    return !0;
  if (event.defaultPrevented)
    return !1;
  for (let node = event.target; node != view.dom; node = node.parentNode)
    if (!node || node.nodeType == 11 || node.pmViewDesc && node.pmViewDesc.stopEvent(event))
      return !1;
  return !0;
}
function dispatchEvent(view, event) {
  !runCustomHandler(view, event) && handlers[event.type] && (view.editable || !(event.type in editHandlers)) && handlers[event.type](view, event);
}
function dispatchKey(view, event) {
  let { input } = view;
  return input.lastKeyDispatched || view.composing ? !1 : (input.lastKeyDispatched = !0, typeof event == "string" && (event = keyEvent(event == "Backspace" ? 8 : 13, event)), view.someProp("handleKeyDown", (f) => f(view, event)));
}
editHandlers.keydown = (view, _event) => {
  let event = _event;
  if (view.input.shiftKey = event.keyCode == 16 || event.shiftKey, view.input.lastKeyCode = event.keyCode, view.input.lastKeyCodeTime = Date.now(), view.input.lastKeyDispatched = !1, !(android && chrome2 && event.keyCode == 13)) {
    if (ios && event.keyCode == 13 && !event.ctrlKey && !event.altKey && !event.metaKey) {
      let now = Date.now();
      view.input.lastIOSEnter = now, view.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        view.input.lastIOSEnter == now && (dispatchKey(view, "Enter"), view.input.lastIOSEnter = 0);
      }, 200);
      return;
    }
    event.keyCode != 229 && view.domObserver.forceFlush(!0), dispatchKey(view, event) || captureKeyDown(view, event) ? event.preventDefault() : setSelectionOrigin(view, "key");
  }
};
editHandlers.keyup = (view, event) => {
  event.keyCode == 16 && (view.input.shiftKey = !1);
};
editHandlers.keypress = (view, _event) => {
  let event = _event;
  if (inOrNearComposition(view) || !event.charCode || event.ctrlKey && !event.altKey || mac2 && event.metaKey)
    return;
  if (view.someProp("handleKeyPress", (f) => f(view, event))) {
    event.preventDefault();
    return;
  }
  let sel = view.state.selection;
  if (!(sel instanceof TextSelection) || !sel.$from.sameParent(sel.$to)) {
    let text2 = String.fromCharCode(event.charCode), deflt = () => view.state.tr.insertText(text2).scrollIntoView();
    !/[\r\n]/.test(text2) && !view.someProp("handleTextInput", (f) => f(view, sel.$from.pos, sel.$to.pos, text2, deflt)) && view.dispatch(deflt()), event.preventDefault();
  }
};
function eventCoords(event) {
  return { left: event.clientX, top: event.clientY };
}
function isNear(event, click) {
  let dx = click.x - event.clientX, dy = click.y - event.clientY;
  return dx * dx + dy * dy < 100;
}
function runHandlerOnContext(view, propName, pos, inside, event) {
  if (inside == -1)
    return !1;
  let $pos = view.state.doc.resolve(inside);
  for (let i = $pos.depth + 1; i > 0; i--)
    if (view.someProp(propName, (f) => i > $pos.depth ? f(view, pos, $pos.nodeAfter, $pos.before(i), event, !0) : f(view, pos, $pos.node(i), $pos.before(i), event, !1)))
      return !0;
  return !1;
}
function updateSelection(view, selection, origin) {
  if (view.focused || view.focus(), view.state.selection.eq(selection))
    return;
  let tr2 = view.state.tr.setSelection(selection);
  tr2.setMeta("pointer", !0), view.dispatch(tr2);
}
function selectClickedLeaf(view, inside) {
  if (inside == -1)
    return !1;
  let $pos = view.state.doc.resolve(inside), node = $pos.nodeAfter;
  return node && node.isAtom && NodeSelection.isSelectable(node) ? (updateSelection(view, new NodeSelection($pos)), !0) : !1;
}
function selectClickedNode(view, inside) {
  if (inside == -1)
    return !1;
  let sel = view.state.selection, selectedNode, selectAt;
  sel instanceof NodeSelection && (selectedNode = sel.node);
  let $pos = view.state.doc.resolve(inside);
  for (let i = $pos.depth + 1; i > 0; i--) {
    let node = i > $pos.depth ? $pos.nodeAfter : $pos.node(i);
    if (NodeSelection.isSelectable(node)) {
      selectedNode && sel.$from.depth > 0 && i >= sel.$from.depth && $pos.before(sel.$from.depth + 1) == sel.$from.pos ? selectAt = $pos.before(sel.$from.depth) : selectAt = $pos.before(i);
      break;
    }
  }
  return selectAt != null ? (updateSelection(view, NodeSelection.create(view.state.doc, selectAt)), !0) : !1;
}
function handleSingleClick(view, pos, inside, event, selectNode) {
  return runHandlerOnContext(view, "handleClickOn", pos, inside, event) || view.someProp("handleClick", (f) => f(view, pos, event)) || (selectNode ? selectClickedNode(view, inside) : selectClickedLeaf(view, inside));
}
function handleDoubleClick(view, pos, inside, event) {
  return runHandlerOnContext(view, "handleDoubleClickOn", pos, inside, event) || view.someProp("handleDoubleClick", (f) => f(view, pos, event));
}
function handleTripleClick(view, pos, inside, event) {
  return runHandlerOnContext(view, "handleTripleClickOn", pos, inside, event) || view.someProp("handleTripleClick", (f) => f(view, pos, event));
}
function selectionForTripleClick(doc3, inside, selectNodes) {
  if (inside == -1)
    return doc3.inlineContent ? TextSelection.create(doc3, 0, doc3.content.size) : null;
  let $pos = doc3.resolve(inside);
  for (let i = $pos.depth + 1; i > 0; i--) {
    let node = i > $pos.depth ? $pos.nodeAfter : $pos.node(i), nodePos = $pos.before(i);
    if (node.inlineContent)
      return TextSelection.create(doc3, nodePos + 1, nodePos + 1 + node.content.size);
    if (selectNodes && NodeSelection.isSelectable(node))
      return NodeSelection.create(doc3, nodePos);
  }
  return null;
}
var wordRE = /[\w_\u00a1-\uffff]+/g;
try {
  wordRE = new RegExp("[\\p{L}\\p{N}_]+", "gu");
} catch {
}
function getWordAt(doc3, pos) {
  let $pos = doc3.resolve(pos), parent = $pos.node(), context = "", from2 = pos, to = pos;
  for (let i = $pos.indexAfter(), sawNonWS = !1; i > 0; i--) {
    let prev = parent.child(i - 1);
    if (!prev.text)
      break;
    let end = from2 == pos ? pos - $pos.posAtIndex(i - 1) : prev.text.length, start2 = end;
    for (; start2 > 0; start2--)
      if (/\S/.test(prev.text[start2 - 1]))
        sawNonWS = !0;
      else if (sawNonWS)
        break;
    if (context = prev.text.slice(start2, end) + context, from2 -= end - start2, start2 || from2 < pos - 50)
      break;
  }
  for (let i = $pos.index(), sawNonWS = !1; i < parent.childCount; i++) {
    let next = parent.child(i);
    if (!next.text)
      break;
    let start2 = to == pos ? pos - $pos.posAtIndex(i) : 0, end = start2;
    for (; end < next.text.length; end++)
      if (/\S/.test(next.text[end]))
        sawNonWS = !0;
      else if (sawNonWS)
        break;
    if (context += next.text.slice(start2, end), to += end - start2, end < next.text.length || to > pos + 50)
      break;
  }
  let lastBefore = from2, firstAfter = to;
  if (Intl.Segmenter) {
    for (let segment of new Intl.Segmenter(void 0, { granularity: "word" }).segment(context))
      if (segment.isWordLike) {
        let start2 = segment.index + from2, end = start2 + segment.segment.length;
        if (end < pos)
          lastBefore = end;
        else if (start2 > pos) {
          firstAfter = start2;
          break;
        } else
          return TextSelection.create(doc3, start2, end);
      }
  } else {
    wordRE.lastIndex = 0;
    for (let m; m = wordRE.exec(context); ) {
      let start2 = m.index + from2, end = start2 + m[0].length;
      if (end < pos)
        lastBefore = end;
      else if (start2 > pos) {
        firstAfter = start2;
        break;
      } else
        return TextSelection.create(doc3, start2, end);
    }
  }
  let before = context.slice(lastBefore - from2, pos - from2), after = context.slice(pos - from2, firstAfter - from2), nonSpaceBefore = /\S*$/.exec(before)[0].length, nonSpaceAfter = /^\S*/.exec(after)[0].length;
  if (nonSpaceBefore || nonSpaceAfter)
    return TextSelection.create(doc3, pos - nonSpaceBefore, pos + nonSpaceAfter);
  let spaceBefore = /\s*$/.exec(before)[0].length, spaceAfter = /^\s*/.exec(after)[0].length;
  return TextSelection.create(doc3, pos - spaceBefore, pos + spaceAfter);
}
var selectNodeModifier = mac2 ? "metaKey" : "ctrlKey";
handlers.mousedown = (view, _event) => {
  let event = _event, now = Date.now();
  if (view.input.shiftKey = event.shiftKey, view.input.lastTouch > now - 500)
    return !1;
  endComposition(view);
  let type = "singleClick";
  now - view.input.lastClick.time < 500 && isNear(event, view.input.lastClick) && !event[selectNodeModifier] && view.input.lastClick.button == event.button && (view.input.lastClick.type == "singleClick" ? type = "doubleClick" : view.input.lastClick.type == "doubleClick" && (type = "tripleClick")), view.input.lastClick = { time: now, x: event.clientX, y: event.clientY, type, button: event.button }, view.input.mouseDown && view.input.mouseDown.done();
  let pos = view.posAtCoords(eventCoords(event));
  if (pos)
    if (event.button == 0) {
      if (!view.hasFocus()) {
        focusPreventScroll(view.dom);
        let active = view.root.activeElement;
        active && !active.contains(view.dom) && active.blur();
      }
      (view.input.mouseDown = new MouseDown(view, pos, event, type)).mightDrag || event.preventDefault();
    } else
      setSelectionOrigin(view, "pointer");
};
var MouseDown = class {
  constructor(view, startPos, event, type) {
    var _a;
    this.view = view, this.startPos = startPos, this.event = event, this.type = type, this.didMove = !1, this.lastPos = -1, this.anchorRange = null, this.startDoc = view.state.doc, this.selectNode = !!event[selectNodeModifier], this.extend = event.shiftKey, this.anchorDoc = this.startDoc;
    let startBase = docBase(view);
    if (this.extend) {
      let sel = view.state.selection;
      this.anchorRange = sel instanceof NodeSelection ? { from: sel.from, to: sel.to } : { from: sel.anchor, to: sel.anchor };
      let rect = sel instanceof NodeSelection ? view.nodeDOM(sel.from).getBoundingClientRect() : view.coordsAtPos(sel.anchor);
      this.anchorOffset = {
        x: (rect.left + rect.right) / 2 - startBase.x,
        y: (rect.top + rect.bottom) / 2 - startBase.y
      };
    } else
      this.anchorOffset = { x: event.clientX - startBase.x, y: event.clientY - startBase.y };
    if (type == "singleClick") {
      let { selection } = view.state, targetNode, targetPos, targetSelected = !1;
      if (selection instanceof NodeSelection && selection.from <= startPos.pos && selection.to >= startPos.pos)
        targetPos = selection.from, targetNode = selection.node, targetSelected = !0;
      else if (startPos.inside > -1)
        targetNode = view.state.doc.nodeAt(startPos.inside), targetPos = startPos.inside;
      else {
        let $pos = view.state.doc.resolve(startPos.pos);
        targetNode = $pos.parent, targetPos = $pos.depth ? $pos.before() : -1;
      }
      if (targetSelected || targetPos > -1 && targetNode.type.spec.draggable && targetNode.type.spec.selectable !== !1) {
        let elt = (_a = view.docView.descAt(targetPos)) === null || _a === void 0 ? void 0 : _a.nodeDOM;
        this.mightDrag = {
          node: targetNode,
          elt,
          pos: targetPos,
          addAttr: !1
        }, elt && !elt.draggable && (this.mightDrag.addAttr = !0, view.domObserver.stopped(() => elt.draggable = !0));
      } else
        this.mightDrag = isInSelection(view, event);
    } else
      this.mightDrag = !1;
    view.root.addEventListener("mouseup", this.up = this.up.bind(this)), view.root.addEventListener("mousemove", this.move = this.move.bind(this)), this.mightDrag || this.select(this.startPos, !0);
  }
  done() {
    this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null), typeof this.mightDrag == "object" && this.mightDrag.addAttr && this.view.domObserver.stopped(() => this.mightDrag.elt.removeAttribute("draggable"));
  }
  maybeRunHandler(pos, event) {
    return (this.type == "singleClick" ? handleSingleClick : this.type == "doubleClick" ? handleDoubleClick : handleTripleClick)(this.view, pos.pos, pos.inside, event, this.selectNode);
  }
  up(event) {
    if (this.done(), !this.view.dom.contains(event.target))
      return;
    let pos = this.startPos;
    this.view.state.doc != this.startDoc && (pos = this.view.posAtCoords(eventCoords(event))), pos && (this.didMove || this.maybeRunHandler(pos, event) || this.select(pos, !0), event.preventDefault());
  }
  move(event) {
    if (event.buttons == 0) {
      this.done();
      return;
    }
    if (!this.didMove && (Math.abs(this.event.x - event.clientX) > 8 || Math.abs(this.event.y - event.clientY) > 8) && (this.didMove = !0, this.mightDrag = !1), !this.mightDrag) {
      let pos = this.view.posAtCoords(eventCoords(event));
      pos && this.select(pos, !1);
    }
    event.preventDefault();
  }
  select(pos, first2) {
    if (pos.pos == this.lastPos)
      return;
    this.lastPos = pos.pos;
    let { view } = this, { doc: doc3 } = view.state, selection = this.type == "singleClick" ? clickedRange(view, doc3, pos) : this.type == "doubleClick" ? getWordAt(doc3, pos.pos) : selectionForTripleClick(doc3, pos.inside, first2);
    selection && (first2 && !this.extend ? this.anchorRange = selection : (!first2 || this.extend) && (doc3.eq(this.anchorDoc) || this.restoreAnchor(), this.anchorRange && this.anchorRange.from < selection.from ? selection = selectionBetween(view, doc3.resolve(this.anchorRange.from), doc3.resolve(selection.to)) : this.anchorRange && this.anchorRange.to > selection.to && (selection = selectionBetween(view, doc3.resolve(this.anchorRange.to), doc3.resolve(selection.from)))), selection.eq(view.state.selection) || (view.input.mouseSelecting = pos, view.dispatch(view.state.tr.setSelection(selection).setMeta("pointer", !0).scrollIntoView()), view.input.mouseSelecting = null));
  }
  restoreAnchor() {
    let base2 = docBase(this.view), pos = this.view.posAtCoords({ left: this.anchorOffset.x + base2.x, top: this.anchorOffset.y + base2.y });
    if (!pos)
      this.anchorRange = null;
    else {
      let { doc: doc3 } = this.view.state;
      this.anchorRange = this.type == "singleClick" ? clickedRange(this.view, doc3, pos) : this.type == "doubleClick" ? getWordAt(doc3, pos.pos) : selectionForTripleClick(doc3, pos.inside, !1), this.anchorDoc = this.view.state.doc;
    }
  }
};
function docBase(view) {
  let rect = view.dom.getBoundingClientRect();
  return { x: rect.left - view.dom.scrollLeft, y: rect.top - view.dom.scrollTop };
}
function clickedRange(view, doc3, pos) {
  if (pos.inside > -1) {
    let target = doc3.nodeAt(pos.inside);
    if (target.isAtom && NodeSelection.isSelectable(target))
      return NodeSelection.create(doc3, pos.inside);
  }
  let $pos = doc3.resolve(pos.pos);
  return selectionBetween(view, $pos, $pos);
}
function isInSelection(view, event) {
  let { selection } = view.state;
  if (selection.empty)
    return !1;
  let sel = view.domSelection();
  if (!sel || sel.rangeCount == 0)
    return !0;
  let rects = sel.getRangeAt(0).getClientRects();
  for (let i = 0; i < rects.length; i++) {
    let rect = rects[i];
    if (rect.left <= event.clientX && rect.right >= event.clientX && rect.top <= event.clientY && rect.bottom >= event.clientY)
      return !0;
  }
  return !1;
}
handlers.touchstart = (view) => {
  view.input.lastTouch = Date.now(), endComposition(view), setSelectionOrigin(view, "pointer");
};
handlers.touchmove = (view) => {
  view.input.lastTouch = Date.now(), setSelectionOrigin(view, "pointer");
};
handlers.contextmenu = (view) => endComposition(view);
function inOrNearComposition(view, event) {
  return view.composing ? !0 : safari && Math.abs(Date.now() - view.input.compositionEndedAt) < 500 ? (view.input.compositionEndedAt = -2e8, !0) : !1;
}
var timeoutComposition = android ? 5e3 : -1;
editHandlers.compositionstart = editHandlers.compositionupdate = (view) => {
  if (!view.composing) {
    view.domObserver.flush();
    let { state } = view, $pos = state.selection.$to;
    if (state.selection instanceof TextSelection && state.selection.empty && (state.storedMarks || !$pos.textOffset && $pos.parentOffset && $pos.nodeBefore.marks.some((m) => m.type.spec.inclusive === !1) || chrome2 && windows && selectionBeforeUneditable(view)))
      view.markCursor = view.state.storedMarks || $pos.marks(), endComposition(view, !0), view.markCursor = null;
    else if (endComposition(view, !state.selection.empty), gecko && view.domSel.active && state.selection.empty && $pos.parentOffset && !$pos.textOffset && $pos.nodeBefore.marks.length)
      for (let { focusNode: node, focusOffset: offset } = view.domSel.range; node && isElt(node) && offset != 0; ) {
        let before = offset < 0 ? node.lastChild : node.childNodes[offset - 1];
        if (!before)
          break;
        if (isText(before)) {
          let sel = view.domSelection();
          sel && sel.collapse(before, before.nodeValue.length);
          break;
        } else
          node = before, offset = -1;
      }
    view.input.composing = !0;
  }
  scheduleComposeEnd(view, timeoutComposition);
};
function selectionBeforeUneditable(view) {
  let { focusNode, focusOffset } = view.domSel.range;
  if (!focusNode || !isElt(focusNode) || focusOffset >= focusNode.childNodes.length)
    return !1;
  let next = focusNode.childNodes[focusOffset];
  return isElt(next) && next.contentEditable == "false";
}
editHandlers.compositionend = (view, event) => {
  view.composing && leaveComposition(view);
};
function leaveComposition(view, sync = !1) {
  view.input.composing = !1, view.input.compositionEndedAt = Date.now(), view.input.compositionPendingChanges = view.domObserver.pendingRecords().length ? view.input.compositionID : 0, view.input.compositionNode = null, view.input.badSafariComposition ? view.domObserver.forceFlush() : view.input.compositionPendingChanges && Promise.resolve().then(() => view.domObserver.flush()), view.input.compositionID++, sync ? endComposition(view) : scheduleComposeEnd(view, 20);
}
function scheduleComposeEnd(view, delay) {
  clearTimeout(view.input.composingTimeout), delay > -1 && (view.input.composingTimeout = setTimeout(() => endComposition(view), delay));
}
function clearComposition(view) {
  view.composing && (view.input.composing = !1, view.input.compositionEndedAt = Date.now());
  for (let node; node = view.input.compositionNodes.pop(); )
    node.markParentDamage();
}
function findCompositionNode(view) {
  let sel = view.domSel.range;
  if (!view.domSel.active || !sel.focusNode)
    return null;
  let textBefore = textNodeBefore(sel.focusNode, sel.focusOffset), textAfter = textNodeAfter(sel.focusNode, sel.focusOffset);
  if (textBefore && textAfter && textBefore != textAfter) {
    let descAfter = textAfter.pmViewDesc, lastChanged = view.domObserver.lastChangedTextNode;
    if (textBefore == lastChanged || textAfter == lastChanged)
      return lastChanged;
    if (!descAfter || !descAfter.isText(textAfter.nodeValue))
      return textAfter;
    if (view.input.compositionNode == textAfter) {
      let descBefore = textBefore.pmViewDesc;
      if (!(!descBefore || !descBefore.isText(textBefore.nodeValue)))
        return textAfter;
    }
  }
  return textBefore || textAfter;
}
function endComposition(view, restarting = !1) {
  if (!(android && view.domObserver.flushingSoon >= 0) && (view.domObserver.forceFlush(), clearComposition(view), restarting || view.docView && view.docView.damage)) {
    let sel = selectionFromDOM(view, view.domSel.readRange()), cur = view.state.selection;
    sel && !sel.eq(cur) ? view.dispatch(view.state.tr.setSelection(sel)) : (view.markCursor || restarting) && !cur.$from.node(cur.$from.sharedDepth(cur.to)).inlineContent ? view.dispatch(view.state.tr.deleteSelection()) : view.updateState(view.state);
  }
}
function captureCopy(view, dom) {
  if (!view.dom.parentNode)
    return;
  let wrap2 = view.dom.parentNode.appendChild(document.createElement("div"));
  wrap2.appendChild(dom), wrap2.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let sel = getSelection(), range = document.createRange();
  range.selectNodeContents(dom), view.dom.blur(), sel.removeAllRanges(), sel.addRange(range), setTimeout(() => {
    wrap2.parentNode && wrap2.parentNode.removeChild(wrap2), view.focus();
  }, 50);
}
var brokenClipboardAPI = ios && webkit_version < 604;
handlers.copy = editHandlers.cut = (view, _event) => {
  let event = _event, sel = view.state.selection, cut2 = event.type == "cut";
  if (sel.empty)
    return;
  let data = brokenClipboardAPI ? null : event.clipboardData, slice2 = sel.content(), { dom, text: text2 } = serializeForClipboard(view, slice2);
  data ? (event.preventDefault(), data.clearData(), data.setData("text/html", dom.innerHTML), data.setData("text/plain", text2)) : captureCopy(view, dom), cut2 && view.dispatch(view.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function sliceSingleNode(slice2) {
  return slice2.openStart == 0 && slice2.openEnd == 0 && slice2.content.childCount == 1 ? slice2.content.firstChild : null;
}
function capturePaste(view, event) {
  if (!view.dom.parentNode)
    return;
  let plainText = view.input.shiftKey || view.state.selection.$from.parent.type.spec.code, target = view.dom.parentNode.appendChild(document.createElement(plainText ? "textarea" : "div"));
  plainText || (target.contentEditable = "true"), target.style.cssText = "position: fixed; left: -10000px; top: 10px", target.focus();
  let plain = view.input.shiftKey && view.input.lastKeyCode != 45;
  setTimeout(() => {
    view.focus(), target.parentNode && target.parentNode.removeChild(target), plainText ? doPaste(view, target.value, null, plain, event) : doPaste(view, target.textContent, target.innerHTML, plain, event);
  }, 50);
}
function doPaste(view, text2, html, preferPlain, event) {
  let slice2 = parseFromClipboard(view, text2, html, preferPlain, view.state.selection.$from);
  if (view.someProp("handlePaste", (f) => f(view, event, slice2 || Slice.empty)))
    return !0;
  if (!slice2)
    return !1;
  let singleNode = sliceSingleNode(slice2), tr2 = singleNode ? view.state.tr.replaceSelectionWith(singleNode, preferPlain) : view.state.tr.replaceSelection(slice2);
  return view.dispatch(tr2.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function getText(clipboardData) {
  let text2 = clipboardData.getData("text/plain") || clipboardData.getData("Text");
  if (text2)
    return text2;
  let uris = clipboardData.getData("text/uri-list");
  return uris ? uris.replace(/\r?\n/g, " ") : "";
}
editHandlers.paste = (view, _event) => {
  let event = _event;
  if (view.composing && !android)
    return;
  let data = brokenClipboardAPI ? null : event.clipboardData, plain = view.input.shiftKey && view.input.lastKeyCode != 45;
  data && doPaste(view, getText(data), data.getData("text/html"), plain, event) ? event.preventDefault() : capturePaste(view, event);
};
var Dragging = class {
  constructor(slice2, move, node) {
    this.slice = slice2, this.move = move, this.node = node;
  }
}, dragCopyModifier = mac2 ? "altKey" : "ctrlKey";
function dragMoves(view, event) {
  let copy2;
  return view.someProp("dragCopies", (test) => {
    copy2 = copy2 || test(event);
  }), copy2 != null ? !copy2 : !event[dragCopyModifier];
}
handlers.dragstart = (view, _event) => {
  let event = _event, mouseDown = view.input.mouseDown;
  if (mouseDown && mouseDown.done(), !event.dataTransfer)
    return;
  let sel = view.state.selection, pos = sel.empty ? null : view.posAtCoords(eventCoords(event)), node;
  if (!(pos && pos.pos >= sel.from && pos.pos <= (sel instanceof NodeSelection ? sel.to - 1 : sel.to))) {
    if (mouseDown && typeof mouseDown.mightDrag == "object")
      node = NodeSelection.create(view.state.doc, mouseDown.mightDrag.pos);
    else if (event.target && isElt(event.target)) {
      let desc = view.docView.nearestDesc(event.target, !0);
      desc && desc.node.type.spec.draggable && desc != view.docView && (node = NodeSelection.create(view.state.doc, desc.posBefore));
    }
  }
  let draggedSlice = (node || view.state.selection).content(), { dom, text: text2, slice: slice2 } = serializeForClipboard(view, draggedSlice);
  (!event.dataTransfer.files.length || !chrome2 || chrome_version > 120) && event.dataTransfer.clearData(), event.dataTransfer.setData(brokenClipboardAPI ? "Text" : "text/html", dom.innerHTML), event.dataTransfer.effectAllowed = "copyMove", brokenClipboardAPI || event.dataTransfer.setData("text/plain", text2), view.dragging = new Dragging(slice2, dragMoves(view, event), node);
};
handlers.dragend = (view) => {
  let dragging = view.dragging;
  window.setTimeout(() => {
    view.dragging == dragging && (view.dragging = null);
  }, 50);
};
editHandlers.dragover = editHandlers.dragenter = (_, e) => e.preventDefault();
editHandlers.drop = (view, event) => {
  try {
    handleDrop(view, event, view.dragging);
  } finally {
    view.dragging = null;
  }
};
function handleDrop(view, event, dragging) {
  if (!event.dataTransfer)
    return;
  let eventPos = view.posAtCoords(eventCoords(event));
  if (!eventPos)
    return;
  let $mouse = view.state.doc.resolve(eventPos.pos), slice2 = dragging && dragging.slice;
  slice2 ? view.someProp("transformPasted", (f) => {
    slice2 = f(slice2, view, !1);
  }) : slice2 = parseFromClipboard(view, getText(event.dataTransfer), brokenClipboardAPI ? null : event.dataTransfer.getData("text/html"), !1, $mouse);
  let move = !!(dragging && dragMoves(view, event));
  if (view.someProp("handleDrop", (f) => f(view, event, slice2 || Slice.empty, move))) {
    event.preventDefault();
    return;
  }
  if (!slice2)
    return;
  event.preventDefault();
  let insertPos = slice2 ? dropPoint(view.state.doc, $mouse.pos, slice2) : $mouse.pos;
  insertPos == null && (insertPos = $mouse.pos);
  let tr2 = view.state.tr;
  if (move) {
    let { node } = dragging;
    node ? node.replace(tr2) : tr2.deleteSelection();
  }
  let pos = tr2.mapping.map(insertPos), isNode = slice2.openStart == 0 && slice2.openEnd == 0 && slice2.content.childCount == 1, beforeInsert = tr2.doc;
  if (isNode ? tr2.replaceRangeWith(pos, pos, slice2.content.firstChild) : tr2.replaceRange(pos, pos, slice2), tr2.doc.eq(beforeInsert))
    return;
  let $pos = tr2.doc.resolve(pos);
  if (isNode && NodeSelection.isSelectable(slice2.content.firstChild) && $pos.nodeAfter && $pos.nodeAfter.sameMarkup(slice2.content.firstChild))
    tr2.setSelection(new NodeSelection($pos));
  else {
    let end = tr2.mapping.map(insertPos);
    tr2.mapping.maps[tr2.mapping.maps.length - 1].forEach((_from, _to, _newFrom, newTo) => end = newTo), tr2.setSelection(selectionBetween(view, $pos, tr2.doc.resolve(end)));
  }
  view.focus(), view.dispatch(tr2.setMeta("uiEvent", "drop"));
}
handlers.focus = (view) => {
  if (view.input.lastFocus = Date.now(), !view.focused && (view.domObserver.stopped(() => view.dom.classList.add("ProseMirror-focused")), view.focused = !0, view.domSel.read(), !view.domSel.synced)) {
    let startSel = view.domSel.range;
    setTimeout(() => {
      let curSel = view.domSel.readRange();
      curSel && startSel.eq(curSel) && view.domSel.sync();
    }, 20);
  }
};
handlers.blur = (view, _event) => {
  let event = _event;
  view.focused && (view.domObserver.stopped(() => view.dom.classList.remove("ProseMirror-focused")), event.relatedTarget && view.dom.contains(event.relatedTarget) && view.domSel.deactivate(), view.focused = !1);
};
handlers.beforeinput = (view, _event) => {
  if (android && _event.inputType == "deleteContentBackward") {
    view.domObserver.flushSoon();
    let { domChangeCount } = view.input;
    setTimeout(() => {
      if (view.input.domChangeCount != domChangeCount || view.domObserver.pendingRecords().length || (view.dom.blur(), view.focus(), dispatchKey(view, "Backspace")))
        return;
      let { $cursor } = view.state.selection;
      $cursor && $cursor.pos > 0 && view.dispatch(view.state.tr.delete($cursor.pos - 1, $cursor.pos).scrollIntoView());
    }, 50);
  }
};
for (let prop in editHandlers)
  handlers[prop] = editHandlers[prop];
function compareObjs(a, b) {
  if (a == b)
    return !0;
  for (let p in a)
    if (a[p] !== b[p])
      return !1;
  for (let p in b)
    if (!(p in a))
      return !1;
  return !0;
}
var FragmentCursor = class {
  constructor(frag) {
    this.frag = frag, this.index = 0, this.off = 0;
  }
  nodeAt(off) {
    for (; this.off <= off && this.index < this.frag.childCount; ) {
      let next = this.frag.child(this.index);
      if (this.off == off)
        return next;
      this.off += next.nodeSize, this.index++;
    }
    return null;
  }
}, WidgetType = class _WidgetType {
  constructor(toDOM, spec) {
    this.toDOM = toDOM, this.spec = spec || noSpec, this.side = this.spec.side || 0;
  }
  map(mapping, span, offset, oldOffset) {
    let { pos, deleted } = mapping.mapResult(span.from + oldOffset, this.side < 0 ? -1 : 1);
    return deleted ? null : new Decoration(pos - offset, pos - offset, this);
  }
  valid() {
    return !0;
  }
  eq(other) {
    return this == other || other instanceof _WidgetType && (this.spec.key && this.spec.key == other.spec.key || this.toDOM == other.toDOM && compareObjs(this.spec, other.spec));
  }
  destroy(node) {
    this.spec.destroy && this.spec.destroy(node);
  }
}, InlineType = class _InlineType {
  constructor(attrs, spec) {
    this.attrs = attrs, this.spec = spec || noSpec;
  }
  map(mapping, span, offset, oldOffset) {
    let from2 = mapping.map(span.from + oldOffset, this.spec.inclusiveStart ? -1 : 1) - offset, to = mapping.map(span.to + oldOffset, this.spec.inclusiveEnd ? 1 : -1) - offset;
    return from2 >= to ? null : new Decoration(from2, to, this);
  }
  valid(_, span) {
    return span.from < span.to;
  }
  eq(other) {
    return this == other || other instanceof _InlineType && compareObjs(this.attrs, other.attrs) && compareObjs(this.spec, other.spec);
  }
  static is(span) {
    return span.type instanceof _InlineType;
  }
  destroy() {
  }
}, NodeType2 = class _NodeType {
  constructor(attrs, spec) {
    this.attrs = attrs, this.spec = spec || noSpec;
  }
  map(mapping, span, offset, oldOffset) {
    let from2 = mapping.mapResult(span.from + oldOffset, 1);
    if (from2.deleted)
      return null;
    let to = mapping.mapResult(span.to + oldOffset, -1);
    return to.deleted || to.pos <= from2.pos ? null : new Decoration(from2.pos - offset, to.pos - offset, this);
  }
  valid(node, span, cursor) {
    let found2 = cursor.nodeAt(span.from);
    return !!found2 && !found2.isText && span.from + found2.nodeSize == span.to;
  }
  eq(other) {
    return this == other || other instanceof _NodeType && compareObjs(this.attrs, other.attrs) && compareObjs(this.spec, other.spec);
  }
  destroy() {
  }
}, Decoration = class _Decoration {
  /**
  @internal
  */
  constructor(from2, to, type) {
    this.from = from2, this.to = to, this.type = type;
  }
  /**
  @internal
  */
  copy(from2, to) {
    return new _Decoration(from2, to, this.type);
  }
  /**
  @internal
  */
  eq(other, offset = 0) {
    return this.type.eq(other.type) && this.from + offset == other.from && this.to + offset == other.to;
  }
  /**
  @internal
  */
  map(mapping, offset, oldOffset) {
    return this.type.map(mapping, this, offset, oldOffset);
  }
  /**
  Creates a widget decoration, which is a DOM node that's shown in
  the document at the given position. It is recommended that you
  delay rendering the widget by passing a function that will be
  called when the widget is actually drawn in a view, but you can
  also directly pass a DOM node. `getPos` can be used to find the
  widget's current document position.
  */
  static widget(pos, toDOM, spec) {
    return new _Decoration(pos, pos, new WidgetType(toDOM, spec));
  }
  /**
  Creates an inline decoration, which adds the given attributes to
  each inline node between `from` and `to`.
  */
  static inline(from2, to, attrs, spec) {
    return new _Decoration(from2, to, new InlineType(attrs, spec));
  }
  /**
  Creates a node decoration. `from` and `to` should point precisely
  before and after a node in the document. That node, and only that
  node, will receive the given attributes.
  */
  static node(from2, to, attrs, spec) {
    return new _Decoration(from2, to, new NodeType2(attrs, spec));
  }
  /**
  The spec provided when creating this decoration. Can be useful
  if you've stored extra information in that object.
  */
  get spec() {
    return this.type.spec;
  }
  /**
  @internal
  */
  get inline() {
    return this.type instanceof InlineType;
  }
  /**
  @internal
  */
  get widget() {
    return this.type instanceof WidgetType;
  }
}, none = [], noSpec = {}, DecorationSet = class _DecorationSet {
  /**
  @internal
  */
  constructor(local, children) {
    this.local = local.length ? local : none, this.children = children.length ? children : none;
  }
  /**
  Create a set of decorations, using the structure of the given
  document. This will consume (modify) the `decorations` array, so
  you must make a copy if you want need to preserve that.
  */
  static create(doc3, decorations) {
    return decorations.length ? buildTree(decorations, doc3, 0, noSpec) : empty;
  }
  /**
  Find all decorations in this set which touch the given range
  (including decorations that start or end directly at the
  boundaries) and match the given predicate on their spec. When
  `start` and `end` are omitted, all decorations in the set are
  considered. When `predicate` isn't given, all decorations are
  assumed to match.
  */
  find(start2, end, predicate) {
    let result = [];
    return this.findInner(start2 ?? 0, end ?? 1e9, result, 0, predicate), result;
  }
  findInner(start2, end, result, offset, predicate) {
    for (let i = 0; i < this.local.length; i++) {
      let span = this.local[i];
      if (span.from > end)
        break;
      span.to >= start2 && (!predicate || predicate(span.spec)) && result.push(span.copy(span.from + offset, span.to + offset));
    }
    for (let i = 0; i < this.children.length && !(this.children[i] >= end); i += 3)
      if (this.children[i + 1] > start2) {
        let childOff = this.children[i] + 1;
        this.children[i + 2].findInner(start2 - childOff, end - childOff, result, offset + childOff, predicate);
      }
  }
  /**
  Map the set of decorations in response to a change in the
  document.
  */
  map(mapping, doc3, options) {
    return this == empty || mapping.maps.length == 0 ? this : this.mapInner(mapping, doc3, 0, 0, options || noSpec);
  }
  /**
  @internal
  */
  mapInner(mapping, node, offset, oldOffset, options) {
    let newLocal;
    if (this.local.length) {
      let cur = new FragmentCursor(node.content);
      for (let i = 0; i < this.local.length; i++) {
        let mapped = this.local[i].map(mapping, offset, oldOffset);
        mapped && mapped.type.valid(node, mapped, cur) ? (newLocal || (newLocal = [])).push(mapped) : options.onRemove && options.onRemove(this.local[i].spec);
      }
    }
    return this.children.length ? mapChildren(this.children, newLocal || [], mapping, node, offset, oldOffset, options) : newLocal ? new _DecorationSet(newLocal.sort(byPos), none) : empty;
  }
  /**
  Add the given array of decorations to the ones in the set,
  producing a new set. Consumes the `decorations` array. Needs
  access to the current document to create the appropriate tree
  structure.
  */
  add(doc3, decorations) {
    return decorations.length ? this == empty ? _DecorationSet.create(doc3, decorations) : this.addInner(doc3, decorations, 0) : this;
  }
  addInner(doc3, decorations, offset) {
    let children, childIndex = 0;
    doc3.forEach((childNode, childOffset) => {
      let baseOffset = childOffset + offset, found2;
      if (found2 = takeSpansForNode(decorations, childNode, baseOffset)) {
        for (children || (children = this.children.slice()); childIndex < children.length && children[childIndex] < childOffset; )
          childIndex += 3;
        children[childIndex] == childOffset ? children[childIndex + 2] = children[childIndex + 2].addInner(childNode, found2, baseOffset + 1) : children.splice(childIndex, 0, childOffset, childOffset + childNode.nodeSize, buildTree(found2, childNode, baseOffset + 1, noSpec)), childIndex += 3;
      }
    });
    let local = moveSpans(childIndex ? withoutNulls(decorations) : decorations, -offset).sort(byPos);
    if (local.length) {
      let cur = new FragmentCursor(doc3.content);
      for (let i = 0; i < local.length; i++)
        local[i].type.valid(doc3, local[i], cur) || local.splice(i--, 1);
    }
    return new _DecorationSet(local.length ? this.local.concat(local).sort(byPos) : this.local, children || this.children);
  }
  /**
  Create a new set that contains the decorations in this set, minus
  the ones in the given array.
  */
  remove(decorations) {
    return decorations.length == 0 || this == empty ? this : this.removeInner(decorations, 0);
  }
  removeInner(decorations, offset) {
    let children = this.children, local = this.local;
    for (let i = 0; i < children.length; i += 3) {
      let found2, from2 = children[i] + offset, to = children[i + 1] + offset;
      for (let j2 = 0, span; j2 < decorations.length; j2++)
        (span = decorations[j2]) && span.from > from2 && span.to < to && (decorations[j2] = null, (found2 || (found2 = [])).push(span));
      if (!found2)
        continue;
      children == this.children && (children = this.children.slice());
      let removed = children[i + 2].removeInner(found2, from2 + 1);
      removed != empty ? children[i + 2] = removed : (children.splice(i, 3), i -= 3);
    }
    if (local.length) {
      for (let i = 0, span; i < decorations.length; i++)
        if (span = decorations[i])
          for (let j2 = 0; j2 < local.length; j2++)
            local[j2].eq(span, offset) && (local == this.local && (local = this.local.slice()), local.splice(j2--, 1));
    }
    return children == this.children && local == this.local ? this : local.length || children.length ? new _DecorationSet(local, children) : empty;
  }
  forChild(offset, node) {
    if (this == empty)
      return this;
    if (node.isLeaf)
      return _DecorationSet.empty;
    let child, local, low = 0, high = this.children.length / 3;
    for (; low < high; ) {
      let mid = low + high >>> 1, index = mid * 3, start3 = this.children[index];
      if (start3 < offset)
        low = mid + 1;
      else if (start3 > offset)
        high = mid;
      else {
        child = this.children[index + 2];
        break;
      }
    }
    let start2 = offset + 1, end = start2 + node.content.size;
    for (let i = 0; i < this.local.length; i++) {
      let dec = this.local[i];
      if (dec.from < end && dec.to > start2 && dec.type instanceof InlineType) {
        let from2 = Math.max(start2, dec.from) - start2, to = Math.min(end, dec.to) - start2;
        from2 < to && (local || (local = [])).push(dec.copy(from2, to));
      }
    }
    if (local) {
      let localSet = new _DecorationSet(local.sort(byPos), none);
      return child ? new DecorationGroup([localSet, child]) : localSet;
    }
    return child || empty;
  }
  /**
  @internal
  */
  eq(other) {
    if (this == other)
      return !0;
    if (!(other instanceof _DecorationSet) || this.local.length != other.local.length || this.children.length != other.children.length)
      return !1;
    for (let i = 0; i < this.local.length; i++)
      if (!this.local[i].eq(other.local[i]))
        return !1;
    for (let i = 0; i < this.children.length; i += 3)
      if (this.children[i] != other.children[i] || this.children[i + 1] != other.children[i + 1] || !this.children[i + 2].eq(other.children[i + 2]))
        return !1;
    return !0;
  }
  /**
  @internal
  */
  locals(node) {
    return removeOverlap(this.localsInner(node));
  }
  /**
  @internal
  */
  localsInner(node) {
    if (this == empty)
      return none;
    if (node.inlineContent || !this.local.some(InlineType.is))
      return this.local;
    let result = [];
    for (let i = 0; i < this.local.length; i++)
      this.local[i].type instanceof InlineType || result.push(this.local[i]);
    return result;
  }
  forEachSet(f) {
    f(this);
  }
};
DecorationSet.empty = new DecorationSet([], []);
DecorationSet.removeOverlap = removeOverlap;
var empty = DecorationSet.empty, DecorationGroup = class _DecorationGroup {
  constructor(members) {
    this.members = members;
  }
  map(mapping, doc3) {
    let mappedDecos = this.members.map((member) => member.map(mapping, doc3, noSpec));
    return _DecorationGroup.from(mappedDecos);
  }
  forChild(offset, child) {
    if (child.isLeaf)
      return DecorationSet.empty;
    let found2 = [];
    for (let i = 0; i < this.members.length; i++) {
      let result = this.members[i].forChild(offset, child);
      result != empty && (result instanceof _DecorationGroup ? found2 = found2.concat(result.members) : found2.push(result));
    }
    return _DecorationGroup.from(found2);
  }
  eq(other) {
    if (!(other instanceof _DecorationGroup) || other.members.length != this.members.length)
      return !1;
    for (let i = 0; i < this.members.length; i++)
      if (!this.members[i].eq(other.members[i]))
        return !1;
    return !0;
  }
  locals(node) {
    let result, sorted = !0;
    for (let i = 0; i < this.members.length; i++) {
      let locals = this.members[i].localsInner(node);
      if (locals.length)
        if (!result)
          result = locals;
        else {
          sorted && (result = result.slice(), sorted = !1);
          for (let j2 = 0; j2 < locals.length; j2++)
            result.push(locals[j2]);
        }
    }
    return result ? removeOverlap(sorted ? result : result.sort(byPos)) : none;
  }
  // Create a group for the given array of decoration sets, or return
  // a single set when possible.
  static from(members) {
    switch (members.length) {
      case 0:
        return empty;
      case 1:
        return members[0];
      default:
        return new _DecorationGroup(members.every((m) => m instanceof DecorationSet) ? members : members.reduce((r, m) => r.concat(m instanceof DecorationSet ? m : m.members), []));
    }
  }
  forEachSet(f) {
    for (let i = 0; i < this.members.length; i++)
      this.members[i].forEachSet(f);
  }
};
function mapChildren(oldChildren, newLocal, mapping, node, offset, oldOffset, options) {
  let children = oldChildren.slice();
  for (let i = 0, baseOffset = oldOffset; i < mapping.maps.length; i++) {
    let moved = 0;
    mapping.maps[i].forEach((oldStart, oldEnd, newStart, newEnd) => {
      let dSize = newEnd - newStart - (oldEnd - oldStart);
      for (let i2 = 0; i2 < children.length; i2 += 3) {
        let end = children[i2 + 1];
        if (end < 0 || oldStart > end + baseOffset - moved)
          continue;
        let start2 = children[i2] + baseOffset - moved;
        oldEnd >= start2 ? children[i2 + 1] = oldStart <= start2 ? -2 : -1 : oldStart >= baseOffset && dSize && (children[i2] += dSize, children[i2 + 1] += dSize);
      }
      moved += dSize;
    }), baseOffset = mapping.maps[i].map(baseOffset, -1);
  }
  let mustRebuild = !1;
  for (let i = 0; i < children.length; i += 3)
    if (children[i + 1] < 0) {
      if (children[i + 1] == -2) {
        mustRebuild = !0, children[i + 1] = -1;
        continue;
      }
      let from2 = mapping.map(oldChildren[i] + oldOffset), fromLocal = from2 - offset;
      if (fromLocal < 0 || fromLocal >= node.content.size) {
        mustRebuild = !0;
        continue;
      }
      let to = mapping.map(oldChildren[i + 1] + oldOffset, -1), toLocal = to - offset, { index, offset: childOffset } = node.content.findIndex(fromLocal), childNode = node.maybeChild(index);
      if (childNode && childOffset == fromLocal && childOffset + childNode.nodeSize == toLocal) {
        let mapped = children[i + 2].mapInner(mapping, childNode, from2 + 1, oldChildren[i] + oldOffset + 1, options);
        mapped != empty ? (children[i] = fromLocal, children[i + 1] = toLocal, children[i + 2] = mapped) : (children[i + 1] = -2, mustRebuild = !0);
      } else
        mustRebuild = !0;
    }
  if (mustRebuild) {
    let decorations = mapAndGatherRemainingDecorations(children, oldChildren, newLocal, mapping, offset, oldOffset, options), built = buildTree(decorations, node, 0, options);
    newLocal = built.local;
    for (let i = 0; i < children.length; i += 3)
      children[i + 1] < 0 && (children.splice(i, 3), i -= 3);
    for (let i = 0, j2 = 0; i < built.children.length; i += 3) {
      let from2 = built.children[i];
      for (; j2 < children.length && children[j2] < from2; )
        j2 += 3;
      children.splice(j2, 0, built.children[i], built.children[i + 1], built.children[i + 2]);
    }
  }
  return new DecorationSet(newLocal.sort(byPos), children);
}
function moveSpans(spans, offset) {
  if (!offset || !spans.length)
    return spans;
  let result = [];
  for (let i = 0; i < spans.length; i++) {
    let span = spans[i];
    result.push(new Decoration(span.from + offset, span.to + offset, span.type));
  }
  return result;
}
function mapAndGatherRemainingDecorations(children, oldChildren, decorations, mapping, offset, oldOffset, options) {
  function gather(set, oldOffset2) {
    for (let i = 0; i < set.local.length; i++) {
      let mapped = set.local[i].map(mapping, offset, oldOffset2);
      mapped ? decorations.push(mapped) : options.onRemove && options.onRemove(set.local[i].spec);
    }
    for (let i = 0; i < set.children.length; i += 3)
      gather(set.children[i + 2], set.children[i] + oldOffset2 + 1);
  }
  for (let i = 0; i < children.length; i += 3)
    children[i + 1] == -1 && gather(children[i + 2], oldChildren[i] + oldOffset + 1);
  return decorations;
}
function takeSpansForNode(spans, node, offset) {
  if (node.isLeaf)
    return null;
  let end = offset + node.nodeSize, found2 = null;
  for (let i = 0, span; i < spans.length; i++)
    (span = spans[i]) && span.from > offset && span.to < end && ((found2 || (found2 = [])).push(span), spans[i] = null);
  return found2;
}
function withoutNulls(array) {
  let result = [];
  for (let i = 0; i < array.length; i++)
    array[i] != null && result.push(array[i]);
  return result;
}
function buildTree(spans, node, offset, options) {
  let children = [], hasNulls = !1;
  node.forEach((childNode, localStart) => {
    let found2 = takeSpansForNode(spans, childNode, localStart + offset);
    if (found2) {
      hasNulls = !0;
      let subtree = buildTree(found2, childNode, offset + localStart + 1, options);
      subtree != empty && children.push(localStart, localStart + childNode.nodeSize, subtree);
    }
  });
  let locals = moveSpans(hasNulls ? withoutNulls(spans) : spans, -offset).sort(byPos);
  if (locals.length) {
    let cur = new FragmentCursor(node.content);
    for (let i = 0; i < locals.length; i++)
      locals[i].type.valid(node, locals[i], cur) || (options.onRemove && options.onRemove(locals[i].spec), locals.splice(i--, 1));
  }
  return locals.length || children.length ? new DecorationSet(locals, children) : empty;
}
function byPos(a, b) {
  return a.from - b.from || a.to - b.to;
}
function removeOverlap(spans) {
  let working = spans;
  for (let i = 0; i < working.length - 1; i++) {
    let span = working[i];
    if (span.from != span.to)
      for (let j2 = i + 1; j2 < working.length; j2++) {
        let next = working[j2];
        if (next.from == span.from) {
          next.to != span.to && (working == spans && (working = spans.slice()), working[j2] = next.copy(next.from, span.to), insertAhead(working, j2 + 1, next.copy(span.to, next.to)));
          continue;
        } else {
          next.from < span.to && (working == spans && (working = spans.slice()), working[i] = span.copy(span.from, next.from), insertAhead(working, j2, span.copy(next.from, span.to)));
          break;
        }
      }
  }
  return working;
}
function insertAhead(array, i, deco) {
  for (; i < array.length && byPos(deco, array[i]) > 0; )
    i++;
  array.splice(i, 0, deco);
}
function viewDecorations(view) {
  let found2 = [];
  return view.someProp("decorations", (f) => {
    let result = f(view.state);
    result && result != empty && found2.push(result);
  }), view.cursorWrapper && found2.push(DecorationSet.create(view.state.doc, [view.cursorWrapper.deco])), DecorationGroup.from(found2);
}
function parseBetween(view, from_, to_, addedNodes) {
  let { node: parent, fromOffset, toOffset, from: from2, to } = view.docView.parseRange(from_, to_), domSel = view.domSel.range, find2, anchor = domSel.anchorNode;
  if (anchor && contains(view.dom, anchor) && (find2 = [{ node: anchor, offset: domSel.anchorOffset }], selectionCollapsed(domSel) || find2.push({ node: domSel.focusNode, offset: domSel.focusOffset })), chrome2 && view.input.lastKeyCode === 8)
    for (let off = toOffset; off > fromOffset; off--) {
      let node = parent.childNodes[off - 1], desc = node.pmViewDesc;
      if (node.nodeName == "BR" && !desc) {
        toOffset = off;
        break;
      }
      if (!desc || desc.size)
        break;
    }
  let startDoc = view.state.doc, parser = view.someProp("domParser") || DOMParser.fromSchema(view.state.schema), $from = startDoc.resolve(from2), sel = null, doc3 = parser.parse(parent, {
    topNode: $from.parent,
    topMatch: $from.parent.contentMatchAt($from.index()),
    topOpen: !0,
    from: fromOffset,
    to: toOffset,
    preserveWhitespace: $from.parent.type.whitespace == "pre" ? "full" : !0,
    findPositions: find2,
    ruleFromNode: ruleFromNode(addedNodes),
    context: $from
  });
  if (find2 && find2[0].pos != null) {
    let anchor2 = find2[0].pos, head = find2[1] && find2[1].pos;
    head == null && (head = anchor2), sel = { anchor: anchor2 + from2, head: head + from2 };
  }
  return { doc: doc3, sel, from: from2, to };
}
var ruleFromNode = (added) => (dom) => {
  let desc = dom.pmViewDesc;
  if (desc)
    return desc.parseRule(added);
  if (dom.nodeName == "BR" && dom.parentNode) {
    if (safari && /^(ul|ol)$/i.test(dom.parentNode.nodeName)) {
      let skip = document.createElement("div");
      return skip.appendChild(document.createElement("li")), { skip };
    } else if (dom.parentNode.lastChild == dom || safari && /^(tr|table)$/i.test(dom.parentNode.nodeName))
      return { ignore: !0 };
  } else if (dom.nodeName == "IMG" && dom.getAttribute("mark-placeholder"))
    return { ignore: !0 };
  return null;
}, isInline = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function readDOMChange(view, from2, to, selChange, typeOver, addedNodes) {
  let compositionID = view.input.compositionPendingChanges || (view.composing ? view.input.compositionID : 0);
  if (view.input.compositionPendingChanges = 0, from2 < 0) {
    let origin = view.input.lastSelectionTime > Date.now() - 50 ? view.input.lastSelectionOrigin : null, newSel = selectionFromDOM(view, view.domSel.range, origin);
    if (newSel && !view.state.selection.eq(newSel) && view.domSel.active) {
      if (chrome2 && android && view.input.lastKeyCode === 13 && Date.now() - 100 < view.input.lastKeyCodeTime && dispatchKey(view, "Enter"))
        return;
      let tr2 = view.state.tr.setSelection(newSel);
      origin == "pointer" ? tr2.setMeta("pointer", !0) : origin == "key" && tr2.scrollIntoView(), compositionID && tr2.setMeta("composition", compositionID), view.dispatch(tr2);
    }
    return;
  }
  let $before = view.state.doc.resolve(from2), shared = $before.sharedDepth(to);
  from2 = $before.before(shared + 1), to = view.state.doc.resolve(to).after(shared + 1);
  let sel = view.state.selection, parse = parseBetween(view, from2, to, addedNodes), doc3 = view.state.doc, compare = doc3.slice(parse.from, parse.to), preferredPos, preferredSide;
  view.input.lastKeyCode === 8 && Date.now() - 100 < view.input.lastKeyCodeTime ? (preferredPos = view.state.selection.to, preferredSide = "end") : (preferredPos = view.state.selection.from, preferredSide = "start"), view.input.lastKeyCode = null;
  let change = findDiff(compare.content, parse.doc.content, parse.from, preferredPos, preferredSide);
  if (change && view.input.domChangeCount++, (ios && view.input.lastIOSEnter > Date.now() - 225 || android) && addedNodes.some((n) => isElt(n) && !isInline.test(n.nodeName)) && (!change || change.endA >= change.endB) && dispatchKey(view, "Enter")) {
    view.input.lastIOSEnter = 0;
    return;
  }
  if (!change)
    if (typeOver && sel instanceof TextSelection && !sel.empty && sel.$head.sameParent(sel.$anchor) && !view.composing && !(parse.sel && parse.sel.anchor != parse.sel.head))
      change = { start: sel.from, endA: sel.to, endB: sel.to };
    else {
      if (parse.sel) {
        let sel2 = resolveSelection(view, view.state.doc, parse.sel);
        if (sel2 && !sel2.eq(view.state.selection)) {
          let tr2 = view.state.tr.setSelection(sel2);
          compositionID && tr2.setMeta("composition", compositionID), view.dispatch(tr2);
        }
      }
      return;
    }
  view.state.selection.from < view.state.selection.to && change.start == change.endB && view.state.selection instanceof TextSelection && (change.start > view.state.selection.from && change.start <= view.state.selection.from + 2 && view.state.selection.from >= parse.from ? change.start = view.state.selection.from : change.endA < view.state.selection.to && change.endA >= view.state.selection.to - 2 && view.state.selection.to <= parse.to && (change.endB += view.state.selection.to - change.endA, change.endA = view.state.selection.to));
  let $from = parse.doc.resolveNoCache(change.start - parse.from), $to = parse.doc.resolveNoCache(change.endB - parse.from), $fromA = doc3.resolve(change.start), inlineChange = $from.sameParent($to) && $from.parent.inlineContent && $fromA.end() >= change.endA;
  if ((ios && view.input.lastIOSEnter > Date.now() - 225 && (!inlineChange || addedNodes.some((n) => n.nodeName == "DIV" || n.nodeName == "P")) || !inlineChange && looksLikeEnter(parse.doc, $from.pos, $to.pos)) && dispatchKey(view, "Enter")) {
    view.input.lastIOSEnter = 0;
    return;
  }
  if (view.state.selection.anchor > change.start && (inlineChange ? change.endA > change.start && change.endB == change.start : looksLikeBlockJoin(doc3, change.start, change.endA, $from, $to)) && dispatchKey(view, "Backspace")) {
    android && chrome2 && view.domSel.suppressChanges();
    return;
  }
  chrome2 && change.endB == change.start && (view.input.lastChromeDelete = Date.now()), android && !inlineChange && $from.start() != $to.start() && $to.parentOffset == 0 && $from.depth == $to.depth && parse.sel && parse.sel.anchor == parse.sel.head && parse.sel.head == change.endA && (change.endB -= 2, $to = parse.doc.resolveNoCache(change.endB - parse.from), setTimeout(() => dispatchKey(view, "Enter"), 20));
  let chFrom = change.start, chTo = change.endA, mkTr = (base2) => {
    let tr2 = base2 || view.state.tr.replace(chFrom, chTo, parse.doc.slice(change.start - parse.from, change.endB - parse.from));
    if (parse.sel) {
      let sel2 = resolveSelection(view, tr2.doc, parse.sel);
      sel2 && !(chrome2 && view.composing && sel2.empty && (change.start != change.endB || view.input.lastChromeDelete < Date.now() - 100) && (sel2.head == chFrom || sel2.head == tr2.mapping.map(chTo) - 1)) && tr2.setSelection(sel2);
    }
    return compositionID && tr2.setMeta("composition", compositionID), tr2.scrollIntoView();
  }, markChange;
  if (inlineChange)
    if ($from.pos == $to.pos) {
      let tr2 = mkTr(view.state.tr.delete(chFrom, chTo)), marks = doc3.resolve(change.start).marksAcross(doc3.resolve(change.endA));
      marks && tr2.ensureMarks(marks), view.dispatch(tr2);
    } else if (
      // Adding or removing a mark
      change.endA == change.endB && (markChange = isMarkChange($from.parent.content.cut($from.parentOffset, $to.parentOffset), $fromA.parent.content.cut($fromA.parentOffset, change.endA - $fromA.start())))
    ) {
      let tr2 = mkTr(view.state.tr);
      markChange.type == "add" ? tr2.addMark(chFrom, chTo, markChange.mark) : tr2.removeMark(chFrom, chTo, markChange.mark), view.dispatch(tr2);
    } else if ($from.parent.child($from.index()).isText && $from.index() == $to.index() - ($to.textOffset ? 0 : 1)) {
      let text2 = $from.parent.textBetween($from.parentOffset, $to.parentOffset), deflt = () => mkTr(view.state.tr.insertText(text2, chFrom, chTo));
      view.someProp("handleTextInput", (f) => f(view, chFrom, chTo, text2, deflt)) || view.dispatch(deflt());
    } else
      view.dispatch(mkTr());
  else
    view.dispatch(mkTr());
}
function resolveSelection(view, doc3, parsedSel) {
  return Math.max(parsedSel.anchor, parsedSel.head) > doc3.content.size ? null : selectionBetween(view, doc3.resolve(parsedSel.anchor), doc3.resolve(parsedSel.head));
}
function isMarkChange(cur, prev) {
  let curMarks = cur.firstChild.marks, prevMarks = prev.firstChild.marks, added = curMarks, removed = prevMarks, type, mark, update;
  for (let i = 0; i < prevMarks.length; i++)
    added = prevMarks[i].removeFromSet(added);
  for (let i = 0; i < curMarks.length; i++)
    removed = curMarks[i].removeFromSet(removed);
  if (added.length == 1 && removed.length == 0)
    mark = added[0], type = "add", update = (node) => node.mark(mark.addToSet(node.marks));
  else if (added.length == 0 && removed.length == 1)
    mark = removed[0], type = "remove", update = (node) => node.mark(mark.removeFromSet(node.marks));
  else
    return null;
  let updated = [];
  for (let i = 0; i < prev.childCount; i++)
    updated.push(update(prev.child(i)));
  if (Fragment.from(updated).eq(cur))
    return { mark, type };
}
function looksLikeBlockJoin(old, start2, end, $newStart, $newEnd) {
  if (
    // The content must have shrunk
    end - start2 <= $newEnd.pos - $newStart.pos || // newEnd must point directly at or after the end of the block that newStart points into
    skipClosingAndOpening($newStart, !0, !1) < $newEnd.pos
  )
    return !1;
  let $start = old.resolve(start2);
  if (!$newStart.parent.inlineContent) {
    let after = $start.nodeAfter;
    return after != null && end == start2 + after.nodeSize;
  }
  if ($start.parentOffset < $start.parent.content.size || !$start.parent.isTextblock)
    return !1;
  let $next = old.resolve(skipClosingAndOpening($start, !0, !0));
  return !$next.parent.isTextblock || $next.pos > end || skipClosingAndOpening($next, !0, !1) < end ? !1 : $newStart.parent.content.cut($newStart.parentOffset).eq($next.parent.content);
}
function looksLikeEnter(content, from2, to) {
  let newTextlines = 0, newLeaves = 0;
  return content.nodesBetween(from2, to, (node, pos) => {
    node.isTextblock && pos >= from2 && pos < to ? newTextlines++ : (node.isText ? /\S/.test(node.text.slice(Math.max(0, from2 - pos), Math.min(node.nodeSize, to - pos))) : node.isLeaf) && newLeaves++;
  }), newLeaves == 0 && newTextlines == 1;
}
function skipClosingAndOpening($pos, fromEnd, mayOpen) {
  let depth = $pos.depth, end = fromEnd ? $pos.end() : $pos.pos;
  for (; depth > 0 && (fromEnd || $pos.indexAfter(depth) == $pos.node(depth).childCount); )
    depth--, end++, fromEnd = !1;
  if (mayOpen) {
    let next = $pos.node(depth).maybeChild($pos.indexAfter(depth));
    for (; next && !next.isLeaf; )
      next = next.firstChild, end++;
  }
  return end;
}
function findDiff(a, b, pos, preferredPos, preferredSide) {
  let start2 = a.findDiffStart(b, pos), lenA = pos + a.size, lenB = pos + b.size;
  if (start2 == null)
    return null;
  let { a: endA, b: endB } = a.findDiffEnd(b, lenA, lenB);
  if (preferredSide == "end") {
    let adjust = Math.max(0, start2 - Math.min(endA, endB));
    preferredPos -= endA + adjust - start2;
  }
  if (endA < start2 && lenA < lenB) {
    let move = preferredPos <= start2 && preferredPos >= endA ? start2 - preferredPos : 0;
    start2 -= move, endB = start2 + (endB - endA), endA = start2;
  } else if (endB < start2) {
    let move = preferredPos <= start2 && preferredPos >= endB ? start2 - preferredPos : 0;
    start2 -= move, endA = start2 + (endA - endB), endB = start2;
  }
  return { start: start2, endA, endB };
}
var observeOptions = {
  childList: !0,
  characterData: !0,
  characterDataOldValue: !0,
  attributes: !0,
  attributeOldValue: !0,
  subtree: !0
}, DOMObserver = class {
  constructor(view) {
    this.view = view, this.queue = [], this.flushingSoon = -1, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.started = !1, this.observer = new window.MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++)
        this.queue.push(mutations[i]);
      safari && view.composing && mutations.some((m) => m.type == "childList" && m.target.nodeName == "TR") ? (view.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
    });
  }
  flushSoon() {
    this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
      this.flushingSoon = -1, this.flush();
    }, 20));
  }
  forceFlush(always = !1) {
    this.flushingSoon > -1 ? (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush(!0)) : always && this.flush(!0);
  }
  start() {
    this.observer.takeRecords(), this.observer.observe(this.view.dom, observeOptions), this.started = !0;
  }
  stop() {
    let take = this.observer.takeRecords();
    if (take.length) {
      for (let i = 0; i < take.length; i++)
        this.queue.push(take[i]);
      window.setTimeout(() => this.flush(), 20);
    }
    this.observer.disconnect(), this.started = !1;
  }
  stopped(f) {
    if (!this.started)
      return f();
    this.stop();
    try {
      return f();
    } finally {
      this.start();
    }
  }
  ignoreSelectionChange(sel) {
    if (!sel.focusNode)
      return !0;
    let ancestors = /* @__PURE__ */ new Set(), container;
    for (let scan = sel.focusNode; scan; scan = parentNode(scan))
      ancestors.add(scan);
    for (let scan = sel.anchorNode; scan; scan = parentNode(scan))
      if (ancestors.has(scan)) {
        container = scan;
        break;
      }
    let desc = container && this.view.docView.nearestDesc(container);
    if (desc && desc.ignoreMutation({
      type: "selection",
      target: isText(container) ? container.parentNode : container
    }))
      return this.view.domSel.ignore(sel), !0;
  }
  pendingRecords() {
    for (let mut of this.observer.takeRecords())
      this.queue.push(mut);
    return this.queue;
  }
  flush(readSel = !0) {
    let { view } = this;
    if (!view.docView || this.flushingSoon > -1)
      return;
    let mutations = this.pendingRecords();
    mutations.length && (this.queue = []), readSel && view.domSel.read();
    let selChange = !view.domSel.suppress && !view.domSel.synced && !!hasFocusAndSelection(view) && !this.ignoreSelectionChange(view.domSel.range), from2 = -1, to = -1, typeOver = !1, added = [];
    if (view.editable)
      for (let i = 0; i < mutations.length; i++) {
        let result = this.registerMutation(mutations[i], added);
        result && (from2 = from2 < 0 ? result.from : Math.min(result.from, from2), to = to < 0 ? result.to : Math.max(result.to, to), result.typeOver && (typeOver = !0));
      }
    if (added.some((n) => n.nodeName == "BR") && (view.input.lastKeyCode == 8 || view.input.lastKeyCode == 46 || chrome2 && (view.composing || view.input.compositionEndedAt > Date.now() - 50) && mutations.some((m) => m.type == "childList" && m.removedNodes.length))) {
      for (let node of added)
        if (node.nodeName == "BR" && node.parentNode) {
          let after = node.nextSibling;
          for (; after && isElt(after); ) {
            if (after.contentEditable == "false") {
              node.parentNode.removeChild(node);
              break;
            }
            after = after.firstChild;
          }
        }
    } else if (gecko && added.length) {
      let brs = added.filter((n) => n.nodeName == "BR");
      if (brs.length == 2) {
        let [a, b] = brs;
        a.parentNode && a.parentNode.parentNode == b.parentNode ? b.remove() : a.remove();
      } else {
        let { focusNode } = view.domSel.range;
        for (let br of brs) {
          let parent = br.parentNode;
          parent && parent.nodeName == "LI" && (!focusNode || blockParent(view, focusNode) != parent) && br.remove();
        }
      }
    }
    let newSel = null;
    from2 < 0 && selChange && view.domSel.active && view.input.lastFocus > Date.now() - 200 && view.input.lastTouch < Date.now() - 300 && selectionCollapsed(view.domSel.range) && (newSel = selectionFromDOM(view, view.domSel.range)) && newSel.eq(Selection.near(view.state.doc.resolve(0), 1)) ? (view.input.lastFocus = 0, view.domSel.sync(), view.scrollToSelection()) : (from2 > -1 || selChange) && (from2 > -1 && checkCSS(view), view.input.badSafariComposition && (view.input.badSafariComposition = !1, fixUpBadSafariComposition(view, added)), readDOMChange(this.view, from2, to, selChange, typeOver, added), view.docView && view.docView.damage ? view.updateState(view.state) : selChange && view.domSel.sync());
  }
  registerMutation(mut, added) {
    var _a;
    if (added.indexOf(mut.target) > -1)
      return null;
    let desc;
    for (let scan = mut.target; scan && !(desc = this.view.docView.getDesc(scan)); scan = scan.parentNode)
      ;
    if (mut.type == "attributes" && (desc == this.view.docView || mut.attributeName == "contenteditable" || // Firefox sometimes fires spurious events for null/empty styles
    mut.attributeName == "style" && !mut.oldValue && !mut.target.getAttribute("style")) || !desc || desc.ignoreMutation(mut))
      return null;
    if (mut.type == "childList") {
      for (let i = 0; i < mut.addedNodes.length; i++) {
        let node = mut.addedNodes[i];
        added.push(node), isText(node) && (this.lastChangedTextNode = node);
      }
      if (desc.contentDOM && desc.contentDOM != desc.dom && !desc.contentDOM.contains(mut.target))
        return desc.markDamage(
          4
          /* Damage.Structure */
        ), { from: desc.posBefore, to: desc.posAfter };
      let prev = mut.previousSibling, next = mut.nextSibling, fromOffset = prev && prev.parentNode == mut.target ? domIndex(prev) + 1 : 0, from2 = desc.localPosFromDOM(mut.target, fromOffset, -1), toOffset = next && next.parentNode == mut.target ? domIndex(next) : mut.target.childNodes.length, to = desc.localPosFromDOM(mut.target, toOffset, 1);
      return desc.markDamage(
        !((_a = desc.contentDOM) === null || _a === void 0) && _a.contains(mut.target) ? 2 : 4
        /* Damage.Structure */
      ), { from: from2, to };
    } else return mut.type == "attributes" ? (desc.markDamage(
      4
      /* Damage.Structure */
    ), { from: desc.posAtStart - desc.border, to: desc.posAtEnd + desc.border }) : (this.lastChangedTextNode = mut.target, desc.markDamage(
      desc instanceof TextViewDesc && mut.target == desc.nodeDOM ? 8 : 4
      /* Damage.Structure */
    ), {
      from: desc.posAtStart,
      to: desc.posAtEnd,
      // An event was generated for a text change that didn't change
      // any text. Mark the dom change to fall back to assuming the
      // selection was typed over with an identical value if it can't
      // find another change.
      typeOver: mut.target.nodeValue == mut.oldValue
    });
  }
}, cssChecked = /* @__PURE__ */ new WeakMap(), cssCheckWarned = !1;
function checkCSS(view) {
  if (!cssChecked.has(view) && (cssChecked.set(view, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(view.dom).whiteSpace) !== -1)) {
    if (view.requiresGeckoHackNode = gecko, cssCheckWarned)
      return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), cssCheckWarned = !0;
  }
}
function blockParent(view, node) {
  for (let p = node.parentNode; p && p != view.dom; p = p.parentNode) {
    let desc = view.docView.nearestDesc(p, !0);
    if (desc && desc.node.isBlock)
      return p;
  }
  return null;
}
function fixUpBadSafariComposition(view, addedNodes) {
  var _a;
  let { focusNode, focusOffset } = view.domSel.range;
  for (let node of addedNodes)
    if (((_a = node.parentNode) === null || _a === void 0 ? void 0 : _a.nodeName) == "TR") {
      let nextCell = node.nextSibling;
      for (; nextCell && nextCell.nodeName != "TD" && nextCell.nodeName != "TH"; )
        nextCell = nextCell.nextSibling;
      if (nextCell) {
        let parent = nextCell;
        for (; ; ) {
          let first2 = parent.firstChild;
          if (!first2 || !isElt(first2) || first2.contentEditable == "false" || /^(BR|IMG)$/.test(first2.nodeName))
            break;
          parent = first2;
        }
        parent.insertBefore(node, parent.firstChild), focusNode == node && view.domSelection().collapse(node, focusOffset);
      } else
        node.parentNode.removeChild(node);
    }
}
var EditorView = class {
  /**
  Create a view. `place` may be a DOM node that the editor should
  be appended to, a function that will place it into the document,
  or an object whose `mount` property holds the node to use as the
  document container. If it is `null`, the editor will not be
  added to the document.
  */
  constructor(place, props) {
    this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new InputState(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = props, this.state = props.state, this.directPlugins = props.plugins || [], this.directPlugins.forEach(checkStateComponent), this.dispatch = this.dispatch.bind(this), this.dom = place && place.mount || document.createElement("div"), place && (place.appendChild ? place.appendChild(this.dom) : typeof place == "function" ? place(this.dom) : place.mount && (this.mounted = !0)), this.editable = getEditable(this), updateCursorWrapper(this), this.nodeViews = buildNodeViews(this), this.docView = docViewDesc(this.state.doc, computeDocDeco(this), viewDecorations(this), this.dom, this), this.domObserver = new DOMObserver(this), this.domSel = new DOMSelState(this), this.domObserver.start(), this.domSel.read(), initInput(this), this.updatePluginViews();
  }
  /**
  Holds `true` when a
  [composition](https://w3c.github.io/uievents/#events-compositionevents)
  is active.
  */
  get composing() {
    return this.input.composing;
  }
  /**
  The view's current [props](https://prosemirror.net/docs/ref/#view.EditorProps).
  */
  get props() {
    if (this._props.state != this.state) {
      let prev = this._props;
      this._props = {};
      for (let name in prev)
        this._props[name] = prev[name];
      this._props.state = this.state;
    }
    return this._props;
  }
  /**
  Update the view's props. Will immediately cause an update to
  the DOM.
  */
  update(props) {
    props.handleDOMEvents != this._props.handleDOMEvents && ensureListeners(this);
    let prevProps = this._props;
    this._props = props, props.plugins && (props.plugins.forEach(checkStateComponent), this.directPlugins = props.plugins), this.updateStateInner(props.state, prevProps);
  }
  /**
  Update the view by updating existing props object with the object
  given as argument. Equivalent to `view.update(Object.assign({},
  view.props, props))`.
  */
  setProps(props) {
    let updated = {};
    for (let name in this._props)
      updated[name] = this._props[name];
    updated.state = this.state;
    for (let name in props)
      updated[name] = props[name];
    this.update(updated);
  }
  /**
  Update the editor's `state` prop, without touching any of the
  other props.
  */
  updateState(state) {
    this.updateStateInner(state, this._props);
  }
  updateStateInner(state, prevProps) {
    var _a;
    let prev = this.state, redraw = !1, updateSel = !1;
    state.storedMarks && this.composing && (clearComposition(this), updateSel = !0), this.state = state;
    let pluginsChanged = prev.plugins != state.plugins || this._props.plugins != prevProps.plugins;
    if (pluginsChanged || this._props.plugins != prevProps.plugins || this._props.nodeViews != prevProps.nodeViews) {
      let nodeViews = buildNodeViews(this);
      changedNodeViews(nodeViews, this.nodeViews) && (this.nodeViews = nodeViews, redraw = !0);
    }
    (pluginsChanged || prevProps.handleDOMEvents != this._props.handleDOMEvents) && ensureListeners(this), this.editable = getEditable(this), updateCursorWrapper(this);
    let innerDeco = viewDecorations(this), outerDeco = computeDocDeco(this), scroll = prev.plugins != state.plugins && !prev.doc.eq(state.doc) ? "reset" : state.scrollToSelection > prev.scrollToSelection ? "to selection" : "preserve", updateDoc = redraw || !this.docView.matchesNode(state.doc, outerDeco, innerDeco);
    (updateDoc || !state.selection.eq(prev.selection)) && (updateSel = !0);
    let oldScrollPos = scroll == "preserve" && updateSel && this.dom.style.overflowAnchor == null && storeScrollPos(this);
    updateSel && this.domObserver.stopped(() => {
      let forceSelUpdate = updateDoc && chrome2 && !this.composing && !prev.selection.empty && !state.selection.empty && selectionContextChanged(prev.selection, state.selection);
      if (updateDoc) {
        let chromeKludge = chrome2 ? this.trackWrites = this.domSel.range.focusNode : null;
        if (this.composing && (this.input.compositionNode = findCompositionNode(this)), redraw || !this.docView.update(state.doc, outerDeco, innerDeco, this, -1)) {
          let prevOuter = this.docView.outerDeco;
          this.docView.destroy(), this.docView = docViewDesc(state.doc, outerDeco, innerDeco, this.dom, this, prevOuter);
        }
        chromeKludge && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (forceSelUpdate = !0);
      }
      this.domSel.sync(forceSelUpdate);
    }), this.updatePluginViews(prev), !((_a = this.dragging) === null || _a === void 0) && _a.node && !prev.doc.eq(state.doc) && this.updateDraggedNode(this.dragging, prev), scroll == "reset" ? this.dom.scrollTop = 0 : scroll == "to selection" ? this.scrollToSelection() : oldScrollPos && resetScrollPos(oldScrollPos);
  }
  /**
  @internal
  */
  scrollToSelection() {
    let startDOM = this.domSel.range.focusNode;
    if (!(!startDOM || !this.domSel.active)) {
      if (!this.someProp("handleScrollToSelection", (f) => f(this))) if (this.state.selection instanceof NodeSelection) {
        let target = this.docView.domAfterPos(this.state.selection.from);
        isElt(target) && scrollRectIntoView(this, target.getBoundingClientRect(), startDOM);
      } else
        scrollRectIntoView(this, this.coordsAtPos(this.state.selection.head, 1), startDOM);
    }
  }
  destroyPluginViews() {
    let view;
    for (; view = this.pluginViews.pop(); )
      view.destroy && view.destroy();
  }
  updatePluginViews(prevState) {
    if (!prevState || prevState.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
      this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
      for (let i = 0; i < this.directPlugins.length; i++) {
        let plugin = this.directPlugins[i];
        plugin.spec.view && this.pluginViews.push(plugin.spec.view(this));
      }
      for (let i = 0; i < this.state.plugins.length; i++) {
        let plugin = this.state.plugins[i];
        plugin.spec.view && this.pluginViews.push(plugin.spec.view(this));
      }
    } else
      for (let i = 0; i < this.pluginViews.length; i++) {
        let pluginView = this.pluginViews[i];
        pluginView.update && pluginView.update(this, prevState);
      }
  }
  updateDraggedNode(dragging, prev) {
    let sel = dragging.node, found2 = -1;
    if (sel.from < this.state.doc.content.size && this.state.doc.nodeAt(sel.from) == sel.node)
      found2 = sel.from;
    else {
      let movedPos = sel.from + (this.state.doc.content.size - prev.doc.content.size);
      (movedPos > 0 && movedPos < this.state.doc.content.size && this.state.doc.nodeAt(movedPos)) == sel.node && (found2 = movedPos);
    }
    this.dragging = new Dragging(dragging.slice, dragging.move, found2 < 0 ? void 0 : NodeSelection.create(this.state.doc, found2));
  }
  someProp(propName, f) {
    let prop = this._props && this._props[propName], value;
    if (prop != null && (value = f ? f(prop) : prop))
      return value;
    for (let i = 0; i < this.directPlugins.length; i++) {
      let prop2 = this.directPlugins[i].props[propName];
      if (prop2 != null && (value = f ? f(prop2) : prop2))
        return value;
    }
    let plugins = this.state.plugins;
    if (plugins)
      for (let i = 0; i < plugins.length; i++) {
        let prop2 = plugins[i].props[propName];
        if (prop2 != null && (value = f ? f(prop2) : prop2))
          return value;
      }
  }
  /**
  Query whether the view has focus.
  */
  hasFocus() {
    return this.root.activeElement == this.dom;
  }
  /**
  Focus the editor.
  */
  focus() {
    this.editable && focusPreventScroll(this.dom), this.domSel.sync();
  }
  /**
  Get the document root in which the editor exists. This will
  usually be the top-level `document`, but might be a [shadow
  DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Shadow_DOM)
  root if the editor is inside one.
  */
  get root() {
    let connected = this.dom.isConnected !== !1;
    connected || (this._root = null);
    let cached = this._root;
    if (cached == null && connected) {
      for (let search = this.dom.parentNode; search; search = search.parentNode)
        if (search.nodeType == 9 || search.nodeType == 11 && search.host)
          return search.getSelection || (Object.getPrototypeOf(search).getSelection = () => search.ownerDocument.getSelection()), this._root = search;
    }
    return cached || document;
  }
  /**
  When an existing editor view is moved to a new document or
  shadow tree, call this to make it recompute its root.
  */
  updateRoot() {
    this._root = null;
  }
  /**
  Given a pair of viewport coordinates, return the document
  position that corresponds to them. May return null if the given
  coordinates aren't inside of the editor. When an object is
  returned, its `pos` property is the position nearest to the
  coordinates, and its `inside` property holds the position of the
  inner node that the position falls inside of, or -1 if it is at
  the top level, not in any node.
  */
  posAtCoords(coords) {
    return posAtCoords(this, coords);
  }
  /**
  Returns the viewport rectangle at a given document position.
  `left` and `right` will be the same number, as this returns a
  flat cursor-ish rectangle. If the position is between two things
  that aren't directly adjacent, `side` determines which element
  is used. When < 0, the element before the position is used,
  otherwise the element after.
  */
  coordsAtPos(pos, side = 1) {
    return coordsAtPos(this, pos, side);
  }
  /**
  Find the DOM position that corresponds to the given document
  position. When `side` is negative, find the position as close as
  possible to the content before the position. When positive,
  prefer positions close to the content after the position. When
  zero, prefer as shallow a position as possible.
  
  Note that you should **not** mutate the editor's internal DOM,
  only inspect it (and even that is usually not necessary).
  */
  domAtPos(pos, side = 0) {
    return this.docView.domFromPos(pos, side);
  }
  /**
  Find the DOM node that represents the document node after the
  given position. May return `null` when the position doesn't point
  in front of a node or if the node is inside an opaque node view.
  
  This is intended to be able to call things like
  `getBoundingClientRect` on that DOM node. Do **not** mutate the
  editor DOM directly, or add styling this way, since that will be
  immediately overriden by the editor as it redraws the node.
  */
  nodeDOM(pos) {
    let desc = this.docView.descAt(pos);
    return desc ? desc.nodeDOM : null;
  }
  /**
  Find the document position that corresponds to a given DOM
  position. (Whenever possible, it is preferable to inspect the
  document structure directly, rather than poking around in the
  DOM, but sometimes—for example when interpreting an event
  target—you don't have a choice.)
  
  The `bias` parameter can be used to influence which side of a DOM
  node to use when the position is inside a leaf node.
  */
  posAtDOM(node, offset, bias = -1) {
    let pos = this.docView.posFromDOM(node, offset, bias);
    if (pos == null)
      throw new RangeError("DOM position not inside the editor");
    return pos;
  }
  /**
  Find out whether the selection is at the end of a textblock when
  moving in a given direction. When, for example, given `"left"`,
  it will return true if moving left from the current cursor
  position would leave that position's parent textblock. Will apply
  to the view's current state by default, but it is possible to
  pass a different state.
  */
  endOfTextblock(dir, state) {
    return endOfTextblock(this, state || this.state, dir);
  }
  /**
  Run the editor's paste logic with the given HTML string. The
  `event`, if given, will be passed to the
  [`handlePaste`](https://prosemirror.net/docs/ref/#view.EditorProps.handlePaste) hook.
  */
  pasteHTML(html, event) {
    return doPaste(this, "", html, !1, event || new ClipboardEvent("paste"));
  }
  /**
  Run the editor's paste logic with the given plain-text input.
  */
  pasteText(text2, event) {
    return doPaste(this, text2, null, !0, event || new ClipboardEvent("paste"));
  }
  /**
  Serialize the given slice as it would be if it was copied from
  this editor. Returns a DOM element that contains a
  representation of the slice as its children, a textual
  representation, and the transformed slice (which can be
  different from the given input due to hooks like
  [`transformCopied`](https://prosemirror.net/docs/ref/#view.EditorProps.transformCopied)).
  */
  serializeForClipboard(slice2) {
    return serializeForClipboard(this, slice2);
  }
  /**
  Removes the editor from the DOM and destroys all [node
  views](https://prosemirror.net/docs/ref/#view.NodeView).
  */
  destroy() {
    this.docView && (destroyInput(this), this.domSel.destroy(), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], viewDecorations(this), this, -1), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, clearReusedRange());
  }
  /**
  This is true when the view has been
  [destroyed](https://prosemirror.net/docs/ref/#view.EditorView.destroy) (and thus should not be
  used anymore).
  */
  get isDestroyed() {
    return this.docView == null;
  }
  /**
  Used for testing.
  */
  dispatchEvent(event) {
    return dispatchEvent(this, event);
  }
  /**
  @internal
  */
  domSelection() {
    return this.root.getSelection();
  }
};
EditorView.prototype.dispatch = function(tr2) {
  let dispatchTransaction = this._props.dispatchTransaction;
  dispatchTransaction ? dispatchTransaction.call(this, tr2) : this.updateState(this.state.apply(tr2));
};
function computeDocDeco(view) {
  let attrs = /* @__PURE__ */ Object.create(null);
  return attrs.class = "ProseMirror", attrs.contenteditable = String(view.editable), view.someProp("attributes", (value) => {
    if (typeof value == "function" && (value = value(view.state)), value)
      for (let attr in value)
        attr == "class" ? attrs.class += " " + value[attr] : attr == "style" ? attrs.style = (attrs.style ? attrs.style + ";" : "") + value[attr] : !attrs[attr] && attr != "contenteditable" && attr != "nodeName" && (attrs[attr] = String(value[attr]));
  }), attrs.translate || (attrs.translate = "no"), [Decoration.node(0, view.state.doc.content.size, attrs)];
}
function updateCursorWrapper(view) {
  if (view.markCursor) {
    let dom = document.createElement("img");
    dom.className = "ProseMirror-separator", dom.setAttribute("mark-placeholder", "true"), dom.setAttribute("alt", ""), view.cursorWrapper = { dom, deco: Decoration.widget(view.state.selection.from, dom, { raw: !0, marks: view.markCursor }) };
  } else
    view.cursorWrapper = null;
}
function getEditable(view) {
  return !view.someProp("editable", (value) => value(view.state) === !1);
}
function selectionContextChanged(sel1, sel2) {
  let depth = Math.min(sel1.$anchor.sharedDepth(sel1.head), sel2.$anchor.sharedDepth(sel2.head));
  return sel1.$anchor.start(depth) != sel2.$anchor.start(depth);
}
function buildNodeViews(view) {
  let result = /* @__PURE__ */ Object.create(null);
  function add(obj) {
    for (let prop in obj)
      Object.prototype.hasOwnProperty.call(result, prop) || (result[prop] = obj[prop]);
  }
  return view.someProp("nodeViews", add), view.someProp("markViews", add), result;
}
function changedNodeViews(a, b) {
  let nA = 0, nB = 0;
  for (let prop in a) {
    if (a[prop] != b[prop])
      return !0;
    nA++;
  }
  for (let _ in b)
    nB++;
  return nA != nB;
}
function checkStateComponent(plugin) {
  if (plugin.spec.state || plugin.spec.filterTransaction || plugin.spec.appendTransaction)
    throw new RangeError("Plugins passed directly to the view must not have a state component");
}

// node_modules/w3c-keyname/index.js
var base = {
  8: "Backspace",
  9: "Tab",
  10: "Enter",
  12: "NumLock",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  44: "PrintScreen",
  45: "Insert",
  46: "Delete",
  59: ";",
  61: "=",
  91: "Meta",
  92: "Meta",
  106: "*",
  107: "+",
  108: ",",
  109: "-",
  110: ".",
  111: "/",
  144: "NumLock",
  145: "ScrollLock",
  160: "Shift",
  161: "Shift",
  162: "Control",
  163: "Control",
  164: "Alt",
  165: "Alt",
  173: "-",
  186: ";",
  187: "=",
  188: ",",
  189: "-",
  190: ".",
  191: "/",
  192: "`",
  219: "[",
  220: "\\",
  221: "]",
  222: "'"
}, shift = {
  48: ")",
  49: "!",
  50: "@",
  51: "#",
  52: "$",
  53: "%",
  54: "^",
  55: "&",
  56: "*",
  57: "(",
  59: ":",
  61: "+",
  173: "_",
  186: ":",
  187: "+",
  188: "<",
  189: "_",
  190: ">",
  191: "?",
  192: "~",
  219: "{",
  220: "|",
  221: "}",
  222: '"'
}, mac3 = typeof navigator < "u" && /Mac/.test(navigator.platform), ie = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (i = 0; i < 10; i++) base[48 + i] = base[96 + i] = String(i);
var i;
for (i = 1; i <= 24; i++) base[i + 111] = "F" + i;
var i;
for (i = 65; i <= 90; i++)
  base[i] = String.fromCharCode(i + 32), shift[i] = String.fromCharCode(i);
var i;
for (code in base) shift.hasOwnProperty(code) || (shift[code] = base[code]);
var code;
function keyName(event) {
  var ignoreKey2 = mac3 && event.metaKey && event.shiftKey && !event.ctrlKey && !event.altKey || ie && event.shiftKey && event.key && event.key.length == 1 || event.key == "Unidentified", name = !ignoreKey2 && event.key || (event.shiftKey ? shift : base)[event.keyCode] || event.key || "Unidentified";
  return name == "Esc" && (name = "Escape"), name == "Del" && (name = "Delete"), name == "Left" && (name = "ArrowLeft"), name == "Up" && (name = "ArrowUp"), name == "Right" && (name = "ArrowRight"), name == "Down" && (name = "ArrowDown"), name;
}

// node_modules/prosemirror-keymap/dist/index.js
var mac4 = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), windows2 = typeof navigator < "u" && /Win/.test(navigator.platform);
function normalizeKeyName(name) {
  let parts = name.split(/-(?!$)/), result = parts[parts.length - 1];
  result == "Space" && (result = " ");
  let alt, ctrl, shift2, meta;
  for (let i = 0; i < parts.length - 1; i++) {
    let mod = parts[i];
    if (/^(cmd|meta|m)$/i.test(mod))
      meta = !0;
    else if (/^a(lt)?$/i.test(mod))
      alt = !0;
    else if (/^(c|ctrl|control)$/i.test(mod))
      ctrl = !0;
    else if (/^s(hift)?$/i.test(mod))
      shift2 = !0;
    else if (/^mod$/i.test(mod))
      mac4 ? meta = !0 : ctrl = !0;
    else
      throw new Error("Unrecognized modifier name: " + mod);
  }
  return alt && (result = "Alt-" + result), ctrl && (result = "Ctrl-" + result), meta && (result = "Meta-" + result), shift2 && (result = "Shift-" + result), result;
}
function normalize(map2) {
  let copy2 = /* @__PURE__ */ Object.create(null);
  for (let prop in map2)
    copy2[normalizeKeyName(prop)] = map2[prop];
  return copy2;
}
function modifiers(name, event, shift2 = !0) {
  return event.altKey && (name = "Alt-" + name), event.ctrlKey && (name = "Ctrl-" + name), event.metaKey && (name = "Meta-" + name), shift2 && event.shiftKey && (name = "Shift-" + name), name;
}
function keymap(bindings) {
  return new Plugin({ props: { handleKeyDown: keydownHandler(bindings) } });
}
function keydownHandler(bindings) {
  let map2 = normalize(bindings);
  return function(view, event) {
    let name = keyName(event), baseName, direct = map2[modifiers(name, event)];
    if (direct && direct(view.state, view.dispatch, view))
      return !0;
    if (name.length == 1 && name != " ") {
      if (event.shiftKey) {
        let noShift = map2[modifiers(name, event, !1)];
        if (noShift && noShift(view.state, view.dispatch, view))
          return !0;
      }
      if ((event.altKey || event.metaKey || event.ctrlKey) && // Ctrl-Alt may be used for AltGr on Windows
      !(windows2 && event.ctrlKey && event.altKey) && (baseName = base[event.keyCode]) && baseName != name) {
        let fromCode = map2[modifiers(baseName, event)];
        if (fromCode && fromCode(view.state, view.dispatch, view))
          return !0;
      }
    }
    return !1;
  };
}

// node_modules/rope-sequence/dist/index.js
var GOOD_LEAF_SIZE = 200, RopeSequence = function() {
};
RopeSequence.prototype.append = function(other) {
  return other.length ? (other = RopeSequence.from(other), !this.length && other || other.length < GOOD_LEAF_SIZE && this.leafAppend(other) || this.length < GOOD_LEAF_SIZE && other.leafPrepend(this) || this.appendInner(other)) : this;
};
RopeSequence.prototype.prepend = function(other) {
  return other.length ? RopeSequence.from(other).append(this) : this;
};
RopeSequence.prototype.appendInner = function(other) {
  return new Append(this, other);
};
RopeSequence.prototype.slice = function(from2, to) {
  return from2 === void 0 && (from2 = 0), to === void 0 && (to = this.length), from2 >= to ? RopeSequence.empty : this.sliceInner(Math.max(0, from2), Math.min(this.length, to));
};
RopeSequence.prototype.get = function(i) {
  if (!(i < 0 || i >= this.length))
    return this.getInner(i);
};
RopeSequence.prototype.forEach = function(f, from2, to) {
  from2 === void 0 && (from2 = 0), to === void 0 && (to = this.length), from2 <= to ? this.forEachInner(f, from2, to, 0) : this.forEachInvertedInner(f, from2, to, 0);
};
RopeSequence.prototype.map = function(f, from2, to) {
  from2 === void 0 && (from2 = 0), to === void 0 && (to = this.length);
  var result = [];
  return this.forEach(function(elt, i) {
    return result.push(f(elt, i));
  }, from2, to), result;
};
RopeSequence.from = function(values) {
  return values instanceof RopeSequence ? values : values && values.length ? new Leaf(values) : RopeSequence.empty;
};
var Leaf = /* @__PURE__ */ (function(RopeSequence3) {
  function Leaf2(values) {
    RopeSequence3.call(this), this.values = values;
  }
  RopeSequence3 && (Leaf2.__proto__ = RopeSequence3), Leaf2.prototype = Object.create(RopeSequence3 && RopeSequence3.prototype), Leaf2.prototype.constructor = Leaf2;
  var prototypeAccessors = { length: { configurable: !0 }, depth: { configurable: !0 } };
  return Leaf2.prototype.flatten = function() {
    return this.values;
  }, Leaf2.prototype.sliceInner = function(from2, to) {
    return from2 == 0 && to == this.length ? this : new Leaf2(this.values.slice(from2, to));
  }, Leaf2.prototype.getInner = function(i) {
    return this.values[i];
  }, Leaf2.prototype.forEachInner = function(f, from2, to, start2) {
    for (var i = from2; i < to; i++)
      if (f(this.values[i], start2 + i) === !1)
        return !1;
  }, Leaf2.prototype.forEachInvertedInner = function(f, from2, to, start2) {
    for (var i = from2 - 1; i >= to; i--)
      if (f(this.values[i], start2 + i) === !1)
        return !1;
  }, Leaf2.prototype.leafAppend = function(other) {
    if (this.length + other.length <= GOOD_LEAF_SIZE)
      return new Leaf2(this.values.concat(other.flatten()));
  }, Leaf2.prototype.leafPrepend = function(other) {
    if (this.length + other.length <= GOOD_LEAF_SIZE)
      return new Leaf2(other.flatten().concat(this.values));
  }, prototypeAccessors.length.get = function() {
    return this.values.length;
  }, prototypeAccessors.depth.get = function() {
    return 0;
  }, Object.defineProperties(Leaf2.prototype, prototypeAccessors), Leaf2;
})(RopeSequence);
RopeSequence.empty = new Leaf([]);
var Append = /* @__PURE__ */ (function(RopeSequence3) {
  function Append2(left, right) {
    RopeSequence3.call(this), this.left = left, this.right = right, this.length = left.length + right.length, this.depth = Math.max(left.depth, right.depth) + 1;
  }
  return RopeSequence3 && (Append2.__proto__ = RopeSequence3), Append2.prototype = Object.create(RopeSequence3 && RopeSequence3.prototype), Append2.prototype.constructor = Append2, Append2.prototype.flatten = function() {
    return this.left.flatten().concat(this.right.flatten());
  }, Append2.prototype.getInner = function(i) {
    return i < this.left.length ? this.left.get(i) : this.right.get(i - this.left.length);
  }, Append2.prototype.forEachInner = function(f, from2, to, start2) {
    var leftLen = this.left.length;
    if (from2 < leftLen && this.left.forEachInner(f, from2, Math.min(to, leftLen), start2) === !1 || to > leftLen && this.right.forEachInner(f, Math.max(from2 - leftLen, 0), Math.min(this.length, to) - leftLen, start2 + leftLen) === !1)
      return !1;
  }, Append2.prototype.forEachInvertedInner = function(f, from2, to, start2) {
    var leftLen = this.left.length;
    if (from2 > leftLen && this.right.forEachInvertedInner(f, from2 - leftLen, Math.max(to, leftLen) - leftLen, start2 + leftLen) === !1 || to < leftLen && this.left.forEachInvertedInner(f, Math.min(from2, leftLen), to, start2) === !1)
      return !1;
  }, Append2.prototype.sliceInner = function(from2, to) {
    if (from2 == 0 && to == this.length)
      return this;
    var leftLen = this.left.length;
    return to <= leftLen ? this.left.slice(from2, to) : from2 >= leftLen ? this.right.slice(from2 - leftLen, to - leftLen) : this.left.slice(from2, leftLen).append(this.right.slice(0, to - leftLen));
  }, Append2.prototype.leafAppend = function(other) {
    var inner = this.right.leafAppend(other);
    if (inner)
      return new Append2(this.left, inner);
  }, Append2.prototype.leafPrepend = function(other) {
    var inner = this.left.leafPrepend(other);
    if (inner)
      return new Append2(inner, this.right);
  }, Append2.prototype.appendInner = function(other) {
    return this.left.depth >= Math.max(this.right.depth, other.depth) + 1 ? new Append2(this.left, new Append2(this.right, other)) : new Append2(this, other);
  }, Append2;
})(RopeSequence), dist_default2 = RopeSequence;

// node_modules/prosemirror-history/dist/index.js
var max_empty_items = 500, Branch = class _Branch {
  constructor(items, eventCount) {
    this.items = items, this.eventCount = eventCount;
  }
  // Pop the latest event off the branch's history and apply it
  // to a document transform.
  popEvent(state, preserveItems) {
    if (this.eventCount == 0)
      return null;
    let end = this.items.length;
    for (; ; end--)
      if (this.items.get(end - 1).selection) {
        --end;
        break;
      }
    let remap, mapFrom;
    preserveItems && (remap = this.remapping(end, this.items.length), mapFrom = remap.maps.length);
    let transform = state.tr, selection, remaining, addAfter = [], addBefore = [];
    return this.items.forEach((item, i) => {
      if (!item.step) {
        remap || (remap = this.remapping(end, i + 1), mapFrom = remap.maps.length), mapFrom--, addBefore.push(item);
        return;
      }
      if (remap) {
        addBefore.push(new Item(item.map));
        let step = item.step.map(remap.slice(mapFrom)), map2;
        step && transform.maybeStep(step).doc && (map2 = transform.mapping.maps[transform.mapping.maps.length - 1], addAfter.push(new Item(map2, void 0, void 0, addAfter.length + addBefore.length))), mapFrom--, map2 && remap.appendMap(map2, mapFrom);
      } else
        transform.maybeStep(item.step);
      if (item.selection)
        return selection = remap ? item.selection.map(remap.slice(mapFrom)) : item.selection, remaining = new _Branch(this.items.slice(0, end).append(addBefore.reverse().concat(addAfter)), this.eventCount - 1), !1;
    }, this.items.length, 0), { remaining, transform, selection };
  }
  // Create a new branch with the given transform added.
  addTransform(transform, selection, histOptions, preserveItems) {
    let newItems = [], eventCount = this.eventCount, oldItems = this.items, lastItem = !preserveItems && oldItems.length ? oldItems.get(oldItems.length - 1) : null;
    for (let i = 0; i < transform.steps.length; i++) {
      let step = transform.steps[i].invert(transform.docs[i]), item = new Item(transform.mapping.maps[i], step, selection), merged;
      (merged = lastItem && lastItem.merge(item)) && (item = merged, i ? newItems.pop() : oldItems = oldItems.slice(0, oldItems.length - 1)), newItems.push(item), selection && (eventCount++, selection = void 0), preserveItems || (lastItem = item);
    }
    let overflow = eventCount - histOptions.depth;
    return overflow > DEPTH_OVERFLOW && (oldItems = cutOffEvents(oldItems, overflow), eventCount -= overflow), new _Branch(oldItems.append(newItems), eventCount);
  }
  remapping(from2, to) {
    let maps = new Mapping();
    return this.items.forEach((item, i) => {
      let mirrorPos = item.mirrorOffset != null && i - item.mirrorOffset >= from2 ? maps.maps.length - item.mirrorOffset : void 0;
      maps.appendMap(item.map, mirrorPos);
    }, from2, to), maps;
  }
  addMaps(array) {
    return this.eventCount == 0 ? this : new _Branch(this.items.append(array.map((map2) => new Item(map2))), this.eventCount);
  }
  // When the collab module receives remote changes, the history has
  // to know about those, so that it can adjust the steps that were
  // rebased on top of the remote changes, and include the position
  // maps for the remote changes in its array of items.
  rebased(rebasedTransform, rebasedCount) {
    if (!this.eventCount)
      return this;
    rebasedCount = Math.min(this.items.length, rebasedCount);
    let rebasedItems = [], start2 = this.items.length - rebasedCount, mapping = rebasedTransform.mapping, newUntil = rebasedTransform.steps.length, eventCount = this.eventCount;
    this.items.forEach((item) => {
      item.selection && eventCount--;
    }, start2);
    let iRebased = rebasedCount;
    this.items.forEach((item) => {
      let pos = mapping.getMirror(--iRebased);
      if (pos == null)
        return;
      newUntil = Math.min(newUntil, pos);
      let map2 = mapping.maps[pos];
      if (item.step) {
        let step = rebasedTransform.steps[pos].invert(rebasedTransform.docs[pos]), selection = item.selection && item.selection.map(mapping.slice(iRebased + 1, pos));
        selection && eventCount++, rebasedItems.push(new Item(map2, step, selection));
      } else
        rebasedItems.push(new Item(map2));
    }, start2);
    let newMaps = [];
    for (let i = rebasedCount; i < newUntil; i++)
      newMaps.push(new Item(mapping.maps[i]));
    let items = this.items.slice(0, start2).append(newMaps).append(rebasedItems), branch = new _Branch(items, eventCount);
    return branch.emptyItemCount() > max_empty_items && (branch = branch.compress(this.items.length - rebasedItems.length)), branch;
  }
  emptyItemCount() {
    let count = 0;
    return this.items.forEach((item) => {
      item.step || count++;
    }), count;
  }
  // Compressing a branch means rewriting it to push the air (map-only
  // items) out. During collaboration, these naturally accumulate
  // because each remote change adds one. The `upto` argument is used
  // to ensure that only the items below a given level are compressed,
  // because `rebased` relies on a clean, untouched set of items in
  // order to associate old items with rebased steps.
  compress(upto = this.items.length) {
    let remap = this.remapping(0, upto), mapFrom = remap.maps.length, items = [], events = 0;
    return this.items.forEach((item, i) => {
      if (i >= upto)
        items.push(item), item.selection && events++;
      else if (item.step) {
        let step = item.step.map(remap.slice(mapFrom)), map2 = step && step.getMap();
        if (mapFrom--, map2 && remap.appendMap(map2, mapFrom), step) {
          let selection = item.selection && item.selection.map(remap.slice(mapFrom));
          selection && events++;
          let newItem = new Item(map2.invert(), step, selection), merged, last = items.length - 1;
          (merged = items.length && items[last].merge(newItem)) ? items[last] = merged : items.push(newItem);
        }
      } else item.map && mapFrom--;
    }, this.items.length, 0), new _Branch(dist_default2.from(items.reverse()), events);
  }
};
Branch.empty = new Branch(dist_default2.empty, 0);
function cutOffEvents(items, n) {
  let cutPoint;
  return items.forEach((item, i) => {
    if (item.selection && n-- == 0)
      return cutPoint = i, !1;
  }), items.slice(cutPoint);
}
var Item = class _Item {
  constructor(map2, step, selection, mirrorOffset) {
    this.map = map2, this.step = step, this.selection = selection, this.mirrorOffset = mirrorOffset;
  }
  merge(other) {
    if (this.step && other.step && !other.selection) {
      let step = other.step.merge(this.step);
      if (step)
        return new _Item(step.getMap().invert(), step, this.selection);
    }
  }
}, HistoryState = class {
  constructor(done, undone, prevRanges, prevTime, prevComposition) {
    this.done = done, this.undone = undone, this.prevRanges = prevRanges, this.prevTime = prevTime, this.prevComposition = prevComposition;
  }
}, DEPTH_OVERFLOW = 20;
function applyTransaction(history2, state, tr2, options) {
  let historyTr = tr2.getMeta(historyKey), rebased;
  if (historyTr)
    return historyTr.historyState;
  tr2.getMeta(closeHistoryKey) && (history2 = new HistoryState(history2.done, history2.undone, null, 0, -1));
  let appended = tr2.getMeta("appendedTransaction");
  if (tr2.steps.length == 0)
    return history2;
  if (appended && appended.getMeta(historyKey))
    return appended.getMeta(historyKey).redo ? new HistoryState(history2.done.addTransform(tr2, void 0, options, mustPreserveItems(state)), history2.undone, rangesFor(tr2.mapping.maps), history2.prevTime, history2.prevComposition) : new HistoryState(history2.done, history2.undone.addTransform(tr2, void 0, options, mustPreserveItems(state)), null, history2.prevTime, history2.prevComposition);
  if (tr2.getMeta("addToHistory") !== !1 && !(appended && appended.getMeta("addToHistory") === !1)) {
    let composition = tr2.getMeta("composition"), newGroup = history2.prevTime == 0 || !appended && history2.prevComposition != composition && (history2.prevTime < (tr2.time || 0) - options.newGroupDelay || !isAdjacentTo(tr2, history2.prevRanges)), prevRanges = appended ? mapRanges(history2.prevRanges, tr2.mapping) : rangesFor(tr2.mapping.maps);
    return new HistoryState(history2.done.addTransform(tr2, newGroup ? state.selection.getBookmark() : void 0, options, mustPreserveItems(state)), Branch.empty, prevRanges, tr2.time, composition ?? history2.prevComposition);
  } else return (rebased = tr2.getMeta("rebased")) ? new HistoryState(history2.done.rebased(tr2, rebased), history2.undone.rebased(tr2, rebased), mapRanges(history2.prevRanges, tr2.mapping), history2.prevTime, history2.prevComposition) : new HistoryState(history2.done.addMaps(tr2.mapping.maps), history2.undone.addMaps(tr2.mapping.maps), mapRanges(history2.prevRanges, tr2.mapping), history2.prevTime, history2.prevComposition);
}
function isAdjacentTo(transform, prevRanges) {
  if (!prevRanges)
    return !1;
  if (!transform.docChanged)
    return !0;
  let adjacent = !1;
  return transform.mapping.maps[0].forEach((start2, end) => {
    for (let i = 0; i < prevRanges.length; i += 2)
      start2 <= prevRanges[i + 1] && end >= prevRanges[i] && (adjacent = !0);
  }), adjacent;
}
function rangesFor(maps) {
  let result = [];
  for (let i = maps.length - 1; i >= 0 && result.length == 0; i--)
    maps[i].forEach((_from, _to, from2, to) => result.push(from2, to));
  return result;
}
function mapRanges(ranges, mapping) {
  if (!ranges)
    return null;
  let result = [];
  for (let i = 0; i < ranges.length; i += 2) {
    let from2 = mapping.map(ranges[i], 1), to = mapping.map(ranges[i + 1], -1);
    from2 <= to && result.push(from2, to);
  }
  return result;
}
function selectionFromChanges(state, tr2) {
  for (let i = 0; i < tr2.steps.length; i++) {
    let map2 = tr2.mapping.maps[i], pos = -1;
    if (map2.forEach((_start, end) => pos = end), pos < 0) {
      let step = tr2.steps[i];
      (step instanceof AddMarkStep || step instanceof RemoveMarkStep) && (pos = step.to);
    }
    if (pos > -1)
      return Selection.near(state.doc.resolve(pos));
  }
  return state.selection;
}
function histTransaction(history2, state, redo2) {
  let preserveItems = mustPreserveItems(state), histOptions = historyKey.get(state).spec.config, pop = (redo2 ? history2.undone : history2.done).popEvent(state, preserveItems);
  if (!pop)
    return null;
  let selection = pop.selection.resolve(pop.transform.doc), added = (redo2 ? history2.done : history2.undone).addTransform(pop.transform, selectionFromChanges(state, pop.transform).getBookmark(), histOptions, preserveItems), newHist = new HistoryState(redo2 ? added : pop.remaining, redo2 ? pop.remaining : added, null, 0, -1);
  return pop.transform.setSelection(selection).setMeta(historyKey, { redo: redo2, historyState: newHist });
}
var cachedPreserveItems = !1, cachedPreserveItemsPlugins = null;
function mustPreserveItems(state) {
  let plugins = state.plugins;
  if (cachedPreserveItemsPlugins != plugins) {
    cachedPreserveItems = !1, cachedPreserveItemsPlugins = plugins;
    for (let i = 0; i < plugins.length; i++)
      if (plugins[i].spec.historyPreserveItems) {
        cachedPreserveItems = !0;
        break;
      }
  }
  return cachedPreserveItems;
}
function closeHistory(tr2) {
  return tr2.setMeta(closeHistoryKey, !0);
}
var historyKey = new PluginKey("history"), closeHistoryKey = new PluginKey("closeHistory");
function history(config = {}) {
  return config = {
    depth: config.depth || 100,
    newGroupDelay: config.newGroupDelay || 500
  }, new Plugin({
    key: historyKey,
    state: {
      init() {
        return new HistoryState(Branch.empty, Branch.empty, null, 0, -1);
      },
      apply(tr2, hist, state) {
        return applyTransaction(hist, state, tr2, config);
      }
    },
    config,
    props: {
      handleDOMEvents: {
        beforeinput(view, e) {
          let inputType = e.inputType, command2 = inputType == "historyUndo" ? undo : inputType == "historyRedo" ? redo : null;
          return !command2 || !view.editable ? !1 : (e.preventDefault(), command2(view.state, view.dispatch));
        }
      }
    }
  });
}
function buildCommand(redo2, scroll) {
  return (state, dispatch) => {
    let hist = historyKey.getState(state);
    if (!hist || (redo2 ? hist.undone : hist.done).eventCount == 0)
      return !1;
    if (dispatch) {
      let tr2 = histTransaction(hist, state, redo2);
      tr2 && dispatch(scroll ? tr2.scrollIntoView() : tr2);
    }
    return !0;
  };
}
var undo = buildCommand(!1, !0), redo = buildCommand(!0, !0), undoNoScroll = buildCommand(!1, !1), redoNoScroll = buildCommand(!0, !1);
function isHistoryTransaction(tr2) {
  return tr2.getMeta(historyKey) != null;
}

// node_modules/@tiptap/core/dist/index.js
function createChainableState(config) {
  let { state, transaction } = config, { selection } = transaction, { doc: doc3 } = transaction, { storedMarks } = transaction;
  return {
    ...state,
    apply: state.apply.bind(state),
    applyTransaction: state.applyTransaction.bind(state),
    plugins: state.plugins,
    schema: state.schema,
    reconfigure: state.reconfigure.bind(state),
    toJSON: state.toJSON.bind(state),
    get storedMarks() {
      return storedMarks;
    },
    get selection() {
      return selection;
    },
    get doc() {
      return doc3;
    },
    get tr() {
      return selection = transaction.selection, doc3 = transaction.doc, storedMarks = transaction.storedMarks, transaction;
    }
  };
}
var CommandManager = class CommandManager2 {
  constructor(props) {
    this.editor = props.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = props.state;
  }
  get hasCustomState() {
    return !!this.customState;
  }
  get state() {
    return this.customState || this.editor.state;
  }
  get commands() {
    let { rawCommands, editor: editor2, state } = this, { view } = editor2, { tr: tr2 } = state, props = this.buildProps(tr2);
    return Object.fromEntries(Object.entries(rawCommands).map(([name, command2]) => [name, (...args) => {
      let callback = command2(...args)(props);
      return !tr2.getMeta("preventDispatch") && !this.hasCustomState && view.dispatch(tr2), callback;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(startTr, shouldDispatch = !0) {
    let { rawCommands, editor: editor2, state } = this, { view } = editor2, callbacks = [], hasStartTransaction = !!startTr, tr2 = startTr || state.tr, run3 = () => (!hasStartTransaction && shouldDispatch && !tr2.getMeta("preventDispatch") && !this.hasCustomState && view.dispatch(tr2), callbacks.every((callback) => callback === !0)), chain = {
      ...Object.fromEntries(Object.entries(rawCommands).map(([name, command2]) => [name, (...args) => {
        let props = this.buildProps(tr2, shouldDispatch), callback = command2(...args)(props);
        return callbacks.push(callback), chain;
      }])),
      run: run3
    };
    return chain;
  }
  /**
  * Creates a chain that safely returns `false` when run.
  * @returns A non-dispatching command chain.
  * @example
  * const chain = CommandManager.createFakeChain()
  * chain.focus().run() // false
  */
  static createFakeChain() {
    let chain = new Proxy({}, { get: (_target, property) => {
      if (property !== "then")
        return property === "run" ? () => !1 : () => chain;
    } });
    return chain;
  }
  createCan(startTr) {
    let { rawCommands, state } = this, dispatch = !1, tr2 = startTr || state.tr, props = this.buildProps(tr2, dispatch);
    return {
      ...Object.fromEntries(Object.entries(rawCommands).map(([name, command2]) => [name, (...args) => command2(...args)({
        ...props,
        dispatch: void 0
      })])),
      chain: () => this.createChain(tr2, dispatch)
    };
  }
  /**
  * Creates capability checks that safely return `false`.
  * @returns A non-dispatching capability checker.
  * @example
  * const can = CommandManager.createFallbackCan()
  * can.focus() // false
  */
  static createFallbackCan() {
    let chain = CommandManager2.createFakeChain();
    return new Proxy({ chain: () => chain }, { get: (target, property) => {
      if (property !== "then")
        return property === "chain" ? target.chain : () => !1;
    } });
  }
  buildProps(tr2, shouldDispatch = !0) {
    let { rawCommands, editor: editor2, state } = this, { view } = editor2, props = {
      tr: tr2,
      editor: editor2,
      view,
      state: createChainableState({
        state,
        transaction: tr2
      }),
      dispatch: shouldDispatch ? () => {
      } : void 0,
      chain: () => this.createChain(tr2, shouldDispatch),
      can: () => this.createCan(tr2),
      get commands() {
        return Object.fromEntries(Object.entries(rawCommands).map(([name, command2]) => [name, (...args) => command2(...args)(props)]));
      }
    };
    return props;
  }
}, blur = () => ({ editor: editor2, view }) => (requestAnimationFrame(() => {
  if (!editor2.isDestroyed) {
    var _window;
    view.dom.blur(), (_window = window) === null || _window === void 0 || (_window = _window.getSelection()) === null || _window === void 0 || _window.removeAllRanges();
  }
}), !0), clearContent = (emitUpdate = !0) => ({ commands }) => commands.setContent("", { emitUpdate }), clearNodes = () => ({ tr: tr2, dispatch }) => {
  let { selection } = tr2, { ranges } = selection;
  if (!dispatch) return !0;
  let startMapsLength = tr2.mapping.maps.length;
  return ranges.forEach(({ $from, $to }) => {
    let from2 = $from.pos, to = $to.pos, depthMapping = tr2.mapping.slice(startMapsLength), maxSweeps = 1;
    tr2.doc.nodesBetween(depthMapping.map(from2), depthMapping.map(to), (_node, pos) => {
      maxSweeps = Math.max(maxSweeps, tr2.doc.resolve(pos).depth + 1);
    });
    for (let sweep = 0; sweep < maxSweeps; sweep += 1) {
      let docBefore = tr2.doc, sweepMapsLength = tr2.mapping.maps.length, rangeMapping = tr2.mapping.slice(startMapsLength), cachedMapsLength = sweepMapsLength, sweepMapping = tr2.mapping.slice(sweepMapsLength), mappedFrom = rangeMapping.map(from2), mappedTo = rangeMapping.map(to);
      if (docBefore.nodesBetween(mappedFrom, mappedTo, (node, pos) => {
        if (node.type.isText) return;
        tr2.mapping.maps.length !== cachedMapsLength && (cachedMapsLength = tr2.mapping.maps.length, sweepMapping = tr2.mapping.slice(sweepMapsLength));
        let $mappedFrom = tr2.doc.resolve(sweepMapping.map(pos)), $mappedTo = tr2.doc.resolve(sweepMapping.map(pos + node.nodeSize)), nodeRange = $mappedFrom.blockRange($mappedTo);
        if (!nodeRange) return;
        let targetLiftDepth = liftTarget(nodeRange);
        if (node.type.isTextblock) {
          let { defaultType } = $mappedFrom.parent.contentMatchAt($mappedFrom.index()), target = tr2.doc.nodeAt(nodeRange.start);
          defaultType && target && !target.hasMarkup(defaultType) && defaultType.validContent(target.content) && tr2.setNodeMarkup(nodeRange.start, defaultType);
        }
        (targetLiftDepth || targetLiftDepth === 0) && tr2.lift(nodeRange, targetLiftDepth);
      }), tr2.doc.eq(docBefore)) break;
    }
  }), !0;
}, command = (fn2) => (props) => fn2(props), createParagraphNear$1 = () => ({ state, dispatch }) => createParagraphNear(state, dispatch), cut = (originRange, targetPos) => ({ editor: editor2, tr: tr2 }) => {
  let { state } = editor2, contentSlice = state.doc.slice(originRange.from, originRange.to);
  tr2.deleteRange(originRange.from, originRange.to);
  let newPos = tr2.mapping.map(targetPos);
  return tr2.insert(newPos, contentSlice.content), tr2.setSelection(new TextSelection(tr2.doc.resolve(Math.max(newPos - 1, 0)))), !0;
}, deleteCurrentNode = () => ({ tr: tr2, dispatch }) => {
  let { selection } = tr2, currentNode = selection.$anchor.node();
  if (currentNode.content.size > 0) return !1;
  let $pos = tr2.selection.$anchor;
  for (let depth = $pos.depth; depth > 0; depth -= 1) if ($pos.node(depth).type === currentNode.type) {
    if (dispatch) {
      let from2 = $pos.before(depth), to = $pos.after(depth);
      tr2.delete(from2, to).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function getNodeType(nameOrType, schema) {
  if (typeof nameOrType == "string") {
    if (!schema.nodes[nameOrType]) throw Error(`There is no node type named '${nameOrType}'. Maybe you forgot to add the extension?`);
    return schema.nodes[nameOrType];
  }
  return nameOrType;
}
var deleteNode = (typeOrName) => ({ tr: tr2, state, dispatch }) => {
  let type = getNodeType(typeOrName, state.schema), $pos = tr2.selection.$anchor;
  for (let depth = $pos.depth; depth > 0; depth -= 1) if ($pos.node(depth).type === type) {
    if (dispatch) {
      let from2 = $pos.before(depth), to = $pos.after(depth);
      tr2.delete(from2, to).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, deleteRange2 = (range) => ({ tr: tr2, dispatch }) => {
  let { from: from2, to } = range;
  return dispatch && tr2.delete(from2, to), !0;
}, hasTextContent = (nodeSpec) => nodeSpec.content ? /^text(\*|\+)/.test(nodeSpec.content) : !1, expandSelectionForSide = ($pos, schema, side) => {
  if (!$pos.parent.isInline || side === "left" && $pos.pos > $pos.start() || side === "right" && $pos.pos < $pos.end()) return $pos.pos;
  let parentContent = schema.nodes[$pos.parent.type.name].spec;
  return hasTextContent(parentContent) ? side === "left" ? $pos.start() - 1 : $pos.end() + 1 : $pos.pos;
}, expandSelectionForInlineText = ($from, $to, schema) => ({
  from: expandSelectionForSide($from, schema, "left"),
  to: expandSelectionForSide($to, schema, "right")
}), deleteSelection2 = () => ({ state, dispatch }) => {
  if (state.selection.empty) return !1;
  if (dispatch) {
    let tr2 = state.tr, { ranges } = state.selection, marks = state.selection instanceof TextSelection ? state.selection.$from.marksAcross(state.selection.$to) : null, mapFrom = tr2.steps.length;
    ranges.forEach((range) => {
      let mapping = tr2.mapping.slice(mapFrom), $from = tr2.doc.resolve(mapping.map(range.$from.pos)), $to = tr2.doc.resolve(mapping.map(range.$to.pos)), { from: from2, to } = expandSelectionForInlineText($from, $to, state.schema);
      tr2.deleteRange(from2, to);
    }), tr2.selection.empty || tr2.setSelection(TextSelection.near(tr2.doc.resolve(tr2.selection.from))), marks && tr2.ensureMarks(marks), tr2.scrollIntoView(), dispatch(tr2);
  }
  return !0;
}, enter = () => ({ commands }) => commands.keyboardShortcut("Enter"), exitCode$1 = () => ({ state, dispatch }) => exitCode(state, dispatch);
function isRegExp(value) {
  return Object.prototype.toString.call(value) === "[object RegExp]";
}
function objectIncludes(object1, object2, options = { strict: !0 }) {
  let keys2 = Object.keys(object2);
  return keys2.length ? keys2.every((key4) => options.strict ? object2[key4] === object1[key4] : isRegExp(object2[key4]) ? object2[key4].test(object1[key4]) : object2[key4] === object1[key4]) : !0;
}
function findMarkInSet(marks, type, attributes = {}) {
  return marks.find((item) => item.type === type && objectIncludes(Object.fromEntries(Object.keys(attributes).map((k) => [k, item.attrs[k]])), attributes));
}
function isMarkInSet(marks, type, attributes = {}) {
  return !!findMarkInSet(marks, type, attributes);
}
function getMarkRange($pos, type, attributes) {
  if (!$pos || !type) return;
  let start2 = $pos.parent.childAfter($pos.parentOffset);
  if ((!start2.node || !start2.node.marks.some((mark) => mark.type === type)) && (start2 = $pos.parent.childBefore($pos.parentOffset)), !start2.node || !start2.node.marks.some((mark) => mark.type === type)) return;
  if (!attributes) {
    let firstMark = start2.node.marks.find((mark) => mark.type === type);
    firstMark && (attributes = firstMark.attrs);
  }
  if (!findMarkInSet([...start2.node.marks], type, attributes)) return;
  let startIndex = start2.index, startPos = $pos.start() + start2.offset, endIndex = startIndex + 1, endPos = startPos + start2.node.nodeSize;
  for (; startIndex > 0 && isMarkInSet([...$pos.parent.child(startIndex - 1).marks], type, attributes); )
    startIndex -= 1, startPos -= $pos.parent.child(startIndex).nodeSize;
  for (; endIndex < $pos.parent.childCount && isMarkInSet([...$pos.parent.child(endIndex).marks], type, attributes); )
    endPos += $pos.parent.child(endIndex).nodeSize, endIndex += 1;
  return {
    from: startPos,
    to: endPos
  };
}
function getMarkType(nameOrType, schema) {
  if (typeof nameOrType == "string") {
    if (!schema.marks[nameOrType]) throw Error(`There is no mark type named '${nameOrType}'. Maybe you forgot to add the extension?`);
    return schema.marks[nameOrType];
  }
  return nameOrType;
}
var extendMarkRange = (typeOrName, attributes) => ({ tr: tr2, state, dispatch }) => {
  let type = getMarkType(typeOrName, state.schema), { doc: doc3, selection } = tr2, { $from, from: from2, to } = selection;
  if (dispatch) {
    let range = getMarkRange($from, type, attributes);
    if (range && range.from <= from2 && range.to >= to) {
      let newSelection = TextSelection.create(doc3, range.from, range.to);
      tr2.setSelection(newSelection);
    }
  }
  return !0;
}, first = (commands) => (props) => {
  let items = typeof commands == "function" ? commands(props) : commands;
  for (let i = 0; i < items.length; i += 1) if (items[i](props)) return !0;
  return !1;
};
function isTextSelection(value) {
  return value instanceof TextSelection;
}
function minMax(value = 0, min = 0, max = 0) {
  return Math.min(Math.max(value, min), max);
}
function resolveFocusPosition(doc3, position = null) {
  if (!position) return null;
  let selectionAtStart = Selection.atStart(doc3), selectionAtEnd = Selection.atEnd(doc3);
  if (position === "start" || position === !0) return selectionAtStart;
  if (position === "end") return selectionAtEnd;
  let minPos = selectionAtStart.from, maxPos = selectionAtEnd.to;
  return position === "all" ? TextSelection.create(doc3, minMax(0, minPos, maxPos), minMax(doc3.content.size, minPos, maxPos)) : TextSelection.create(doc3, minMax(position, minPos, maxPos), minMax(position, minPos, maxPos));
}
function isAndroid() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function isiOS() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function isSafari() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
var focus = (position = null, options = {}) => ({ editor: editor2, view, tr: tr2, dispatch }) => {
  options = {
    scrollIntoView: !0,
    ...options
  };
  let delayedFocus = () => {
    (isiOS() || isAndroid()) && view.dom.focus(), isSafari() && !isiOS() && !isAndroid() && view.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      editor2.isDestroyed || (view.focus(), options?.scrollIntoView && editor2.commands.scrollIntoView());
    });
  };
  try {
    if (view.hasFocus() && position === null || position === !1) return !0;
  } catch {
    return !1;
  }
  if (dispatch && position === null && !isTextSelection(editor2.state.selection))
    return delayedFocus(), !0;
  let selection = resolveFocusPosition(tr2.doc, position) || editor2.state.selection, isSameSelection = editor2.state.selection.eq(selection);
  return dispatch && (isSameSelection || tr2.setSelection(selection), isSameSelection && tr2.storedMarks && tr2.setStoredMarks(tr2.storedMarks), delayedFocus()), !0;
}, forEach2 = (items, fn2) => (props) => items.every((item, index) => fn2(item, {
  ...props,
  index
})), insertContent = (value, options) => ({ tr: tr2, commands }) => commands.insertContentAt({
  from: tr2.selection.from,
  to: tr2.selection.to
}, value, options), removeWhitespaces = (node) => {
  let children = node.childNodes;
  for (let i = children.length - 1; i >= 0; i -= 1) {
    let child = children[i];
    child.nodeType === 3 && child.nodeValue && /^(\n\s\s|\n)$/.test(child.nodeValue) ? node.removeChild(child) : child.nodeType === 1 && removeWhitespaces(child);
  }
  return node;
};
function elementFromString(value) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  let wrappedValue = `<body>${value}</body>`, html = new window.DOMParser().parseFromString(wrappedValue, "text/html").body;
  return removeWhitespaces(html);
}
function isProseMirrorContent(value) {
  return typeof value?.nodesBetween == "function";
}
function createNodeFromContent(content, schema, options) {
  if (isProseMirrorContent(content)) return content;
  let isJSONContent = typeof content == "object" && content !== null;
  options = {
    slice: !0,
    parseOptions: {},
    ...options
  };
  let isTextContent = typeof content == "string";
  if (isJSONContent) try {
    if (Array.isArray(content) && content.length > 0) return Fragment.fromArray(content.map((item) => schema.nodeFromJSON(item)));
    let node = schema.nodeFromJSON(content);
    return options.errorOnInvalidContent && node.check(), node;
  } catch (error) {
    if (options.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: error });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", content, "Error:", error), createNodeFromContent("", schema, options);
  }
  if (isTextContent) {
    if (options.errorOnInvalidContent) {
      let hasInvalidContent = !1, invalidContent = "", contentCheckSchema = new Schema({
        topNode: schema.spec.topNode,
        marks: schema.spec.marks,
        nodes: schema.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (e) => (hasInvalidContent = !0, invalidContent = typeof e == "string" ? e : e.outerHTML, null)
          }]
        } })
      });
      if (options.slice ? DOMParser.fromSchema(contentCheckSchema).parseSlice(elementFromString(content), options.parseOptions) : DOMParser.fromSchema(contentCheckSchema).parse(elementFromString(content), options.parseOptions), options.errorOnInvalidContent && hasInvalidContent) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${invalidContent}`) });
    }
    let parser = DOMParser.fromSchema(schema);
    return options.slice ? parser.parseSlice(elementFromString(content), options.parseOptions).content : parser.parse(elementFromString(content), options.parseOptions);
  }
  return createNodeFromContent("", schema, options);
}
function isFragment(nodeOrFragment) {
  return !("type" in nodeOrFragment);
}
function selectionToInsertionEnd2(tr2, startLen, bias) {
  let last = tr2.steps.length - 1;
  if (last < startLen) return;
  let step = tr2.steps[last];
  if (!(step instanceof ReplaceStep || step instanceof ReplaceAroundStep)) return;
  let map2 = tr2.mapping.maps[last], end = 0;
  map2.forEach((_from, _to, _newFrom, newTo) => {
    end === 0 && (end = newTo);
  }), tr2.setSelection(Selection.near(tr2.doc.resolve(end), bias));
}
var insertContentAt = (position, value, options) => ({ tr: tr2, dispatch, editor: editor2 }) => {
  if (dispatch) {
    options = {
      parseOptions: editor2.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...options
    };
    let content, emitContentError = (error) => {
      editor2.emit("contentError", {
        editor: editor2,
        error,
        disableCollaboration: () => {
          "collaboration" in editor2.storage && typeof editor2.storage.collaboration == "object" && editor2.storage.collaboration && (editor2.storage.collaboration.isDisabled = !0);
        }
      });
    }, parseOptions = {
      preserveWhitespace: "full",
      ...options.parseOptions
    };
    if (!options.errorOnInvalidContent && !editor2.options.enableContentCheck && editor2.options.emitContentError) try {
      createNodeFromContent(value, editor2.schema, {
        parseOptions,
        errorOnInvalidContent: !0
      });
    } catch (e) {
      emitContentError(e);
    }
    try {
      var _options$errorOnInval;
      content = createNodeFromContent(value, editor2.schema, {
        parseOptions,
        errorOnInvalidContent: (_options$errorOnInval = options.errorOnInvalidContent) !== null && _options$errorOnInval !== void 0 ? _options$errorOnInval : editor2.options.enableContentCheck
      });
    } catch (e) {
      return emitContentError(e), !1;
    }
    let { from: from2, to } = typeof position == "number" ? {
      from: position,
      to: position
    } : {
      from: position.from,
      to: position.to
    }, isOnlyTextContent = !0, isOnlyBlockContent = !0, nodes = isFragment(content) ? content.content : [content];
    if (nodes.forEach((node) => {
      node.check(), isOnlyTextContent = isOnlyTextContent ? node.isText && node.marks.length === 0 : !1, isOnlyBlockContent = isOnlyBlockContent ? node.isBlock : !1;
    }), from2 === to && isOnlyBlockContent) {
      let { parent } = tr2.doc.resolve(from2);
      parent.isTextblock && !parent.type.spec.code && !parent.childCount && (from2 -= 1, to += 1);
    }
    let newContent;
    if (isOnlyTextContent)
      Array.isArray(value) ? newContent = value.map((item) => item.text || "").join("") : isProseMirrorContent(value) ? newContent = nodes.map((node) => {
        var _node$text;
        return (_node$text = node.text) !== null && _node$text !== void 0 ? _node$text : "";
      }).join("") : typeof value == "object" && value && value.text ? newContent = value.text : newContent = value, tr2.insertText(newContent, from2, to);
    else {
      newContent = Fragment.from(nodes);
      let $from = tr2.doc.resolve(from2), $fromNode = $from.node(), fromSelectionAtStart = $from.parentOffset === 0, isTextSelection2 = $fromNode.isText || $fromNode.isTextblock, hasContent = $fromNode.content.size > 0;
      fromSelectionAtStart && isTextSelection2 && hasContent && isOnlyBlockContent && (from2 = Math.max(0, from2 - 1)), tr2.replaceWith(from2, to, nodes);
    }
    options.updateSelection && selectionToInsertionEnd2(tr2, tr2.steps.length - 1, -1), options.applyInputRules && tr2.setMeta("applyInputRules", {
      from: from2,
      text: newContent
    }), options.applyPasteRules && tr2.setMeta("applyPasteRules", {
      from: from2,
      text: newContent
    });
  }
  return !0;
};
function defaultBlockAt2(match) {
  for (let i = 0; i < match.edgeCount; i += 1) {
    let { type } = match.edge(i);
    if (type.isTextblock && !type.hasRequiredAttrs()) return type;
  }
  return null;
}
var insertDefaultBlock = (options = {}) => ({ tr: tr2, dispatch, editor: editor2 }) => {
  let { pos, attrs, content, updateSelection: updateSelection2 = !0 } = options, $pos;
  typeof pos == "number" ? $pos = tr2.doc.resolve(pos) : pos ? $pos = pos : $pos = tr2.selection.$from;
  let defaultType = defaultBlockAt2($pos.parent.contentMatchAt($pos.index()));
  if (!defaultType) return !1;
  let validAttrKeys = Object.keys(defaultType.spec.attrs || {}), filteredAttrs = attrs ? Object.fromEntries(Object.entries(attrs).filter(([key4]) => validAttrKeys.includes(key4))) : {}, node;
  if (content) {
    let parsed = createNodeFromContent(content, editor2.schema);
    node = defaultType.createAndFill(filteredAttrs, parsed);
  } else node = defaultType.createAndFill(filteredAttrs);
  return node ? (dispatch && (tr2.insert($pos.pos, node), updateSelection2 && selectionToInsertionEnd2(tr2, tr2.steps.length - 1, -1)), !0) : !1;
}, joinUp$1 = () => ({ state, dispatch }) => joinUp(state, dispatch), joinDown$1 = () => ({ state, dispatch }) => joinDown(state, dispatch), joinBackward$1 = () => ({ state, dispatch }) => joinBackward(state, dispatch), joinForward$1 = () => ({ state, dispatch }) => joinForward(state, dispatch), canJoinItemsAt = (doc3, pos) => {
  let $pos = doc3.resolve(pos), before = $pos.nodeBefore, after = $pos.nodeAfter;
  return !before || !after ? !1 : !before.type.spec.isolating && !after.type.spec.isolating;
}, joinItemBackward = () => ({ state, dispatch, tr: tr2 }) => {
  try {
    let point = joinPoint(state.doc, state.selection.$from.pos, -1);
    return point == null || !canJoinItemsAt(state.doc, point) ? !1 : (tr2.join(point, 2), dispatch && dispatch(tr2), !0);
  } catch {
    return !1;
  }
}, joinItemForward = () => ({ state, dispatch, tr: tr2 }) => {
  try {
    let point = joinPoint(state.doc, state.selection.$from.pos, 1);
    return point == null || !canJoinItemsAt(state.doc, point) ? !1 : (tr2.join(point, 2), dispatch && dispatch(tr2), !0);
  } catch {
    return !1;
  }
}, joinTextblockBackward$1 = () => ({ state, dispatch }) => joinTextblockBackward(state, dispatch), joinTextblockForward$1 = () => ({ state, dispatch }) => joinTextblockForward(state, dispatch);
function isMacOS() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function normalizeKeyName2(name) {
  let parts = name.split(/-(?!$)/), result = parts[parts.length - 1];
  result === "Space" && (result = " ");
  let alt, ctrl, shift2, meta;
  for (let i = 0; i < parts.length - 1; i += 1) {
    let mod = parts[i];
    if (/^(cmd|meta|m)$/i.test(mod)) meta = !0;
    else if (/^a(lt)?$/i.test(mod)) alt = !0;
    else if (/^(c|ctrl|control)$/i.test(mod)) ctrl = !0;
    else if (/^s(hift)?$/i.test(mod)) shift2 = !0;
    else if (/^mod$/i.test(mod))
      isiOS() || isMacOS() ? meta = !0 : ctrl = !0;
    else throw new Error(`Unrecognized modifier name: ${mod}`);
  }
  return alt && (result = `Alt-${result}`), ctrl && (result = `Ctrl-${result}`), meta && (result = `Meta-${result}`), shift2 && (result = `Shift-${result}`), result;
}
var keyboardShortcut = (name) => ({ editor: editor2, view, tr: tr2, dispatch }) => {
  let keys2 = normalizeKeyName2(name).split(/-(?!$)/), key4 = keys2.find((item) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(item)), event = new KeyboardEvent("keydown", {
    key: key4 === "Space" ? " " : key4,
    altKey: keys2.includes("Alt"),
    ctrlKey: keys2.includes("Ctrl"),
    metaKey: keys2.includes("Meta"),
    shiftKey: keys2.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), capturedTransaction = editor2.captureTransaction(() => {
    view.someProp("handleKeyDown", (f) => f(view, event));
  });
  return capturedTransaction?.steps.forEach((step) => {
    let newStep = step.map(tr2.mapping);
    newStep && dispatch && tr2.maybeStep(newStep);
  }), !0;
};
function isNodeActive(state, typeOrName, attributes = {}) {
  let { from: from2, to, empty: empty2 } = state.selection, type = typeOrName ? getNodeType(typeOrName, state.schema) : null, nodeRanges = [];
  state.doc.nodesBetween(from2, to, (node, pos) => {
    if (node.isText) return;
    let relativeFrom = Math.max(from2, pos), relativeTo = Math.min(to, pos + node.nodeSize);
    nodeRanges.push({
      node,
      from: relativeFrom,
      to: relativeTo
    });
  });
  let selectionRange = to - from2, matchedNodeRanges = nodeRanges.filter((nodeRange) => type ? type.name === nodeRange.node.type.name : !0).filter((nodeRange) => objectIncludes(nodeRange.node.attrs, attributes, { strict: !1 }));
  return empty2 ? !!matchedNodeRanges.length : matchedNodeRanges.reduce((sum, nodeRange) => sum + nodeRange.to - nodeRange.from, 0) >= selectionRange;
}
var lift$1 = (typeOrName, attributes = {}) => ({ state, dispatch }) => isNodeActive(state, getNodeType(typeOrName, state.schema), attributes) ? lift2(state, dispatch) : !1, liftEmptyBlock$1 = () => ({ state, dispatch }) => liftEmptyBlock(state, dispatch), liftListItem$1 = (typeOrName) => ({ state, dispatch }) => {
  let type = getNodeType(typeOrName, state.schema);
  return liftListItem(type)(state, dispatch);
}, newlineInCode$1 = () => ({ state, dispatch }) => newlineInCode(state, dispatch);
function getSchemaTypeNameByName(name, schema) {
  return schema.nodes[name] ? "node" : schema.marks[name] ? "mark" : null;
}
function deleteProps(obj, propOrProps) {
  let props = typeof propOrProps == "string" ? [propOrProps] : propOrProps;
  return Object.keys(obj).reduce((newObj, prop) => (props.includes(prop) || (newObj[prop] = obj[prop]), newObj), {});
}
var resetAttributes = (typeOrName, attributes) => ({ tr: tr2, state, dispatch }) => {
  let nodeType = null, markType = null, schemaType = getSchemaTypeNameByName(typeof typeOrName == "string" ? typeOrName : typeOrName.name, state.schema);
  if (!schemaType) return !1;
  schemaType === "node" && (nodeType = getNodeType(typeOrName, state.schema)), schemaType === "mark" && (markType = getMarkType(typeOrName, state.schema));
  let canReset = !1;
  return tr2.selection.ranges.forEach((range) => {
    state.doc.nodesBetween(range.$from.pos, range.$to.pos, (node, pos) => {
      nodeType && nodeType === node.type && (canReset = !0, dispatch && tr2.setNodeMarkup(pos, void 0, deleteProps(node.attrs, attributes))), markType && node.marks.length && node.marks.forEach((mark) => {
        markType === mark.type && (canReset = !0, dispatch && tr2.addMark(pos, pos + node.nodeSize, markType.create(deleteProps(mark.attrs, attributes))));
      });
    });
  }), canReset;
}, scrollIntoView = () => ({ tr: tr2, dispatch }) => (dispatch && tr2.scrollIntoView(), !0), selectAll2 = () => ({ tr: tr2, dispatch }) => {
  if (dispatch) {
    let selection = new AllSelection(tr2.doc);
    tr2.setSelection(selection);
  }
  return !0;
}, selectNodeBackward$1 = () => ({ state, dispatch }) => selectNodeBackward(state, dispatch), selectNodeForward$1 = () => ({ state, dispatch }) => selectNodeForward(state, dispatch), selectParentNode$1 = () => ({ state, dispatch }) => selectParentNode(state, dispatch), selectTextblockEnd$1 = () => ({ state, dispatch }) => selectTextblockEnd(state, dispatch), selectTextblockStart$1 = () => ({ state, dispatch }) => selectTextblockStart(state, dispatch);
function createDocument(content, schema, parseOptions = {}, options = {}) {
  return createNodeFromContent(content, schema, {
    slice: !1,
    parseOptions,
    errorOnInvalidContent: options.errorOnInvalidContent
  });
}
var setContent = (content, { errorOnInvalidContent, emitUpdate = !0, parseOptions = {} } = {}) => ({ editor: editor2, tr: tr2, dispatch, commands }) => {
  let { doc: doc3 } = tr2;
  if (parseOptions.preserveWhitespace !== "full") {
    let document2 = createDocument(content, editor2.schema, parseOptions, { errorOnInvalidContent: errorOnInvalidContent ?? editor2.options.enableContentCheck });
    if (dispatch) {
      let nodes = isFragment(document2) ? document2.content : [document2];
      tr2.replaceWith(0, doc3.content.size, nodes).setMeta("preventUpdate", !emitUpdate);
    }
    return !0;
  }
  return dispatch && tr2.setMeta("preventUpdate", !emitUpdate), commands.insertContentAt({
    from: 0,
    to: doc3.content.size
  }, content, {
    parseOptions,
    errorOnInvalidContent: errorOnInvalidContent ?? editor2.options.enableContentCheck
  });
};
function getMarkAttributes(state, typeOrName) {
  let type = getMarkType(typeOrName, state.schema), { from: from2, to, empty: empty2 } = state.selection, marks = [];
  empty2 ? (state.storedMarks && marks.push(...state.storedMarks), marks.push(...state.selection.$head.marks())) : state.doc.nodesBetween(from2, to, (node) => {
    marks.push(...node.marks);
  });
  let mark = marks.find((markItem) => markItem.type.name === type.name);
  return mark ? { ...mark.attrs } : {};
}
function combineTransactionSteps(oldDoc, transactions) {
  let transform = new Transform(oldDoc);
  return transactions.forEach((transaction) => {
    transaction.steps.forEach((step) => {
      transform.step(step);
    });
  }), transform;
}
function findChildrenInRange(node, range, predicate) {
  let nodesWithPos = [];
  return node.nodesBetween(range.from, range.to, (child, pos) => {
    predicate(child) && nodesWithPos.push({
      node: child,
      pos
    });
  }), nodesWithPos;
}
function findParentNodeClosestToPos($pos, predicate) {
  for (let i = $pos.depth; i > 0; i -= 1) {
    let node = $pos.node(i);
    if (predicate(node)) return {
      pos: i > 0 ? $pos.before(i) : 0,
      start: $pos.start(i),
      depth: i,
      node
    };
  }
}
function findParentNode(predicate) {
  return (selection) => findParentNodeClosestToPos(selection.$from, predicate);
}
function getExtensionField(extension, field, context) {
  return extension.config[field] === void 0 && extension.parent ? getExtensionField(extension.parent, field, context) : typeof extension.config[field] == "function" ? extension.config[field].bind({
    ...context,
    parent: extension.parent ? getExtensionField(extension.parent, field, context) : null
  }) : extension.config[field];
}
function flattenExtensions(extensions) {
  return extensions.map((extension) => {
    let addExtensions = getExtensionField(extension, "addExtensions", {
      name: extension.name,
      options: extension.options,
      storage: extension.storage
    });
    return addExtensions ? [extension, ...flattenExtensions(addExtensions())] : extension;
  }).flat(10);
}
function getHTMLFromFragment(fragment, schema) {
  let documentFragment = DOMSerializer.fromSchema(schema).serializeFragment(fragment), container = document.implementation.createHTMLDocument().createElement("div");
  return container.appendChild(documentFragment), container.innerHTML;
}
function getSchemaAttributes(attributes, schema) {
  let attributesByType = /* @__PURE__ */ new Map();
  for (let attribute of attributes) {
    var _attributesByType$get;
    let typeAttributes = (_attributesByType$get = attributesByType.get(attribute.type)) !== null && _attributesByType$get !== void 0 ? _attributesByType$get : /* @__PURE__ */ new Map();
    typeAttributes.set(attribute.name, attribute), attributesByType.set(attribute.type, typeAttributes);
  }
  return [...Object.values(schema.nodes), ...Object.values(schema.marks)].flatMap((type) => {
    var _type$spec$attrs;
    return Object.entries((_type$spec$attrs = type.spec.attrs) !== null && _type$spec$attrs !== void 0 ? _type$spec$attrs : {}).map(([name, spec]) => {
      var _attributesByType$get2;
      let local = (_attributesByType$get2 = attributesByType.get(type.name)) === null || _attributesByType$get2 === void 0 ? void 0 : _attributesByType$get2.get(name), hasDefault = Object.hasOwn(spec, "default");
      return {
        type: type.name,
        name,
        attribute: {
          rendered: !0,
          renderHTML: null,
          parseHTML: null,
          keepOnSplit: !0,
          ...local?.attribute,
          default: spec.default,
          isRequired: !hasDefault,
          validate: spec.validate
        }
      };
    });
  });
}
var nodeSchemaFields = {
  content: "string",
  marks: "string",
  group: "string",
  inline: "boolean",
  atom: "boolean",
  selectable: "boolean",
  draggable: "boolean",
  code: "boolean",
  whitespace: ["pre", "normal"],
  definingAsContext: "boolean",
  definingForContent: "boolean",
  defining: "boolean",
  isolating: "boolean",
  linebreakReplacement: "boolean"
}, markSchemaFields = {
  inclusive: "boolean",
  excludes: "string",
  group: "string",
  spanning: "boolean",
  code: "boolean"
};
function structuralFields(spec, fields, path) {
  return Object.fromEntries(Object.entries(fields).flatMap(([name, expected]) => {
    let value = spec[name];
    if (value === void 0) return [];
    if (!(typeof expected == "string" ? typeof value === expected : typeof value == "string" && expected.includes(value))) throw new RangeError(`Invalid schemaSpec field '${path}.${name}'`);
    return [[name, value]];
  }));
}
function mergeType(name, local, external, fields) {
  return {
    ...Object.fromEntries(Object.entries(local).filter(([key4]) => key4 !== "attrs" && !Object.hasOwn(fields, key4))),
    ...structuralFields(external, fields, name),
    attrs: external.attrs
  };
}
function checkTypes(local, external, kind) {
  for (let name of Object.keys(external)) if (!Object.hasOwn(local, name)) throw new RangeError(`schemaSpec requires a local ${kind} extension named '${name}'`);
  for (let name of Object.keys(local)) if (!Object.hasOwn(external, name)) throw new RangeError(`Local ${kind} extension '${name}' is not in schemaSpec`);
}
function mergeSchemaSpec(local, external) {
  checkTypes(local.nodes, external.nodes, "node"), checkTypes(local.marks, external.marks, "mark");
  let nodes = external.spec.nodes, marks = external.spec.marks;
  return external.spec.nodes.forEach((name, spec) => {
    nodes = nodes.update(name, mergeType(name, local.nodes[name], spec, nodeSchemaFields));
  }), external.spec.marks.forEach((name, spec) => {
    marks = marks.update(name, mergeType(name, local.marks[name], spec, markSchemaFields));
  }), {
    topNode: external.topNodeType.name,
    nodes,
    marks
  };
}
function findDuplicates(items) {
  let filtered = items.filter((el2, index) => items.indexOf(el2) !== index);
  return Array.from(new Set(filtered));
}
function splitExtensions(extensions) {
  return {
    baseExtensions: extensions.filter((extension) => extension.type === "extension"),
    nodeExtensions: extensions.filter((extension) => extension.type === "node"),
    markExtensions: extensions.filter((extension) => extension.type === "mark")
  };
}
function getAttributesFromExtensions(extensions) {
  let extensionAttributes = [], { nodeExtensions, markExtensions } = splitExtensions(extensions), nodeAndMarkExtensions = [...nodeExtensions, ...markExtensions], defaultAttribute = {
    default: null,
    validate: void 0,
    rendered: !0,
    renderHTML: null,
    parseHTML: null,
    keepOnSplit: !0,
    isRequired: !1
  }, nodeExtensionTypes = nodeExtensions.filter((ext) => ext.name !== "text").map((ext) => ext.name), markExtensionTypes = markExtensions.map((ext) => ext.name), allExtensionTypes = [...nodeExtensionTypes, ...markExtensionTypes];
  return extensions.forEach((extension) => {
    let addGlobalAttributes = getExtensionField(extension, "addGlobalAttributes", {
      name: extension.name,
      options: extension.options,
      storage: extension.storage,
      extensions: nodeAndMarkExtensions
    });
    addGlobalAttributes && addGlobalAttributes().forEach((globalAttribute) => {
      let resolvedTypes;
      Array.isArray(globalAttribute.types) ? resolvedTypes = globalAttribute.types : globalAttribute.types === "*" ? resolvedTypes = allExtensionTypes : globalAttribute.types === "nodes" ? resolvedTypes = nodeExtensionTypes : globalAttribute.types === "marks" ? resolvedTypes = markExtensionTypes : resolvedTypes = [], resolvedTypes.forEach((type) => {
        Object.entries(globalAttribute.attributes).forEach(([name, attribute]) => {
          extensionAttributes.push({
            type,
            name,
            attribute: {
              ...defaultAttribute,
              ...attribute
            }
          });
        });
      });
    });
  }), nodeAndMarkExtensions.forEach((extension) => {
    let addAttributes = getExtensionField(extension, "addAttributes", {
      name: extension.name,
      options: extension.options,
      storage: extension.storage
    });
    if (!addAttributes) return;
    let attributes = addAttributes();
    Object.entries(attributes).forEach(([name, attribute]) => {
      let mergedAttr = {
        ...defaultAttribute,
        ...attribute
      };
      typeof mergedAttr?.default == "function" && (mergedAttr.default = mergedAttr.default()), mergedAttr?.isRequired && mergedAttr?.default === void 0 && delete mergedAttr.default, extensionAttributes.push({
        type: extension.name,
        name,
        attribute: mergedAttr
      });
    });
  }), extensionAttributes;
}
function isFunction(value) {
  return typeof value == "function";
}
function callOrReturn(value, context = void 0, ...props) {
  return isFunction(value) ? context ? value.bind(context)(...props) : value(...props) : value;
}
function isEmptyObject(value = {}) {
  return Object.keys(value).length === 0 && value.constructor === Object;
}
function splitStyleDeclarations(styles) {
  let result = [], current = "", inSingleQuote = !1, inDoubleQuote = !1, parenDepth = 0, length = styles.length;
  for (let i = 0; i < length; i += 1) {
    let char = styles[i];
    if (char === "'" && !inDoubleQuote) {
      inSingleQuote = !inSingleQuote, current += char;
      continue;
    }
    if (char === '"' && !inSingleQuote) {
      inDoubleQuote = !inDoubleQuote, current += char;
      continue;
    }
    if (!inSingleQuote && !inDoubleQuote) {
      if (char === "(") {
        parenDepth += 1, current += char;
        continue;
      }
      if (char === ")" && parenDepth > 0) {
        parenDepth -= 1, current += char;
        continue;
      }
      if (char === ";" && parenDepth === 0) {
        result.push(current), current = "";
        continue;
      }
    }
    current += char;
  }
  return current && result.push(current), result;
}
function parseStyleEntries(styles) {
  let pairs = [], declarations = splitStyleDeclarations(styles || ""), numDeclarations = declarations.length;
  for (let i = 0; i < numDeclarations; i += 1) {
    let declaration = declarations[i], firstColonIndex = declaration.indexOf(":");
    if (firstColonIndex === -1) continue;
    let property = declaration.slice(0, firstColonIndex).trim(), value = declaration.slice(firstColonIndex + 1).trim();
    property && value && pairs.push([property, value]);
  }
  return pairs;
}
function mergeAttributes(...objects) {
  return objects.filter((item) => !!item).reduce((items, item) => {
    let mergedAttributes = { ...items };
    return Object.entries(item).forEach(([key4, value]) => {
      if (key4 === "__proto__") {
        Object.defineProperty(mergedAttributes, key4, {
          configurable: !0,
          enumerable: !0,
          value,
          writable: !0
        });
        return;
      }
      if (!mergedAttributes[key4]) {
        mergedAttributes[key4] = value;
        return;
      }
      if (key4 === "class") {
        let valueClasses = value ? String(value).split(" ") : [], existingClasses = mergedAttributes[key4] ? mergedAttributes[key4].split(" ") : [], insertClasses = valueClasses.filter((valueClass) => !existingClasses.includes(valueClass));
        mergedAttributes[key4] = [...existingClasses, ...insertClasses].join(" ");
      } else if (key4 === "style") {
        let styleMap = new Map([...parseStyleEntries(mergedAttributes[key4]), ...parseStyleEntries(value)]);
        mergedAttributes[key4] = Array.from(styleMap.entries()).map(([property, val]) => `${property}: ${val}`).join("; ");
      } else mergedAttributes[key4] = value;
    }), mergedAttributes;
  }, {});
}
function getRenderedAttributes(nodeOrMark, extensionAttributes) {
  return extensionAttributes.filter((attribute) => attribute.type === nodeOrMark.type.name).filter((item) => item.attribute.rendered).map((item) => item.attribute.renderHTML ? item.attribute.renderHTML(nodeOrMark.attrs) || {} : { [item.name]: nodeOrMark.attrs[item.name] }).reduce((attributes, attribute) => mergeAttributes(attributes, attribute), {});
}
function fromString(value) {
  return typeof value != "string" ? value : value.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(value) : value === "true" ? !0 : value === "false" ? !1 : value;
}
function injectExtensionAttributesToParseRule(parseRule, extensionAttributes) {
  return "style" in parseRule ? parseRule : {
    ...parseRule,
    getAttrs: (node) => {
      let oldAttributes = parseRule.getAttrs ? parseRule.getAttrs(node) : parseRule.attrs;
      if (oldAttributes === !1) return !1;
      let newAttributes = extensionAttributes.reduce((items, item) => {
        let value = item.attribute.parseHTML ? item.attribute.parseHTML(node) : fromString(node.getAttribute(item.name));
        return value == null ? items : {
          ...items,
          [item.name]: value
        };
      }, {});
      return {
        ...oldAttributes,
        ...newAttributes
      };
    }
  };
}
function cleanUpSchemaItem(data) {
  return Object.fromEntries(Object.entries(data).filter(([key4, value]) => key4 === "attrs" && isEmptyObject(value) ? !1 : value != null));
}
function buildAttributeSpec(extensionAttribute) {
  var _extensionAttribute$a, _extensionAttribute$a2;
  let spec = {};
  return !(!(extensionAttribute == null || (_extensionAttribute$a = extensionAttribute.attribute) === null || _extensionAttribute$a === void 0) && _extensionAttribute$a.isRequired) && "default" in (extensionAttribute?.attribute || {}) && (spec.default = extensionAttribute.attribute.default), (extensionAttribute == null || (_extensionAttribute$a2 = extensionAttribute.attribute) === null || _extensionAttribute$a2 === void 0 ? void 0 : _extensionAttribute$a2.validate) !== void 0 && (spec.validate = extensionAttribute.attribute.validate), [extensionAttribute.name, spec];
}
function getSchemaSpecByResolvedExtensions(extensions, editor2, allAttributes = getAttributesFromExtensions(extensions)) {
  var _nodeExtensions$find;
  let { nodeExtensions, markExtensions } = splitExtensions(extensions);
  return {
    topNode: (_nodeExtensions$find = nodeExtensions.find((extension) => getExtensionField(extension, "topNode"))) === null || _nodeExtensions$find === void 0 ? void 0 : _nodeExtensions$find.name,
    nodes: Object.fromEntries(nodeExtensions.map((extension) => {
      let extensionAttributes = allAttributes.filter((attribute) => attribute.type === extension.name), context = {
        name: extension.name,
        options: extension.options,
        storage: extension.storage,
        editor: editor2
      }, schema = cleanUpSchemaItem({
        ...extensions.reduce((fields, e) => {
          let extendNodeSchema = getExtensionField(e, "extendNodeSchema", context);
          return {
            ...fields,
            ...extendNodeSchema ? extendNodeSchema(extension) : {}
          };
        }, {}),
        content: callOrReturn(getExtensionField(extension, "content", context)),
        marks: callOrReturn(getExtensionField(extension, "marks", context)),
        group: callOrReturn(getExtensionField(extension, "group", context)),
        inline: callOrReturn(getExtensionField(extension, "inline", context)),
        atom: callOrReturn(getExtensionField(extension, "atom", context)),
        selectable: callOrReturn(getExtensionField(extension, "selectable", context)),
        draggable: callOrReturn(getExtensionField(extension, "draggable", context)),
        code: callOrReturn(getExtensionField(extension, "code", context)),
        whitespace: callOrReturn(getExtensionField(extension, "whitespace", context)),
        linebreakReplacement: callOrReturn(getExtensionField(extension, "linebreakReplacement", context)),
        defining: callOrReturn(getExtensionField(extension, "defining", context)),
        isolating: callOrReturn(getExtensionField(extension, "isolating", context)),
        attrs: Object.fromEntries(extensionAttributes.map(buildAttributeSpec))
      }), parseHTML = callOrReturn(getExtensionField(extension, "parseHTML", context));
      parseHTML && (schema.parseDOM = parseHTML.map((parseRule) => injectExtensionAttributesToParseRule(parseRule, extensionAttributes)));
      let renderHTML = getExtensionField(extension, "renderHTML", context);
      renderHTML && (schema.toDOM = (node) => renderHTML({
        node,
        HTMLAttributes: getRenderedAttributes(node, extensionAttributes)
      }));
      let renderText = getExtensionField(extension, "renderText", context);
      return renderText && (schema.toText = renderText), [extension.name, schema];
    })),
    marks: Object.fromEntries(markExtensions.map((extension) => {
      let extensionAttributes = allAttributes.filter((attribute) => attribute.type === extension.name), context = {
        name: extension.name,
        options: extension.options,
        storage: extension.storage,
        editor: editor2
      }, schema = cleanUpSchemaItem({
        ...extensions.reduce((fields, e) => {
          let extendMarkSchema = getExtensionField(e, "extendMarkSchema", context);
          return {
            ...fields,
            ...extendMarkSchema ? extendMarkSchema(extension) : {}
          };
        }, {}),
        inclusive: callOrReturn(getExtensionField(extension, "inclusive", context)),
        excludes: callOrReturn(getExtensionField(extension, "excludes", context)),
        group: callOrReturn(getExtensionField(extension, "group", context)),
        spanning: callOrReturn(getExtensionField(extension, "spanning", context)),
        code: callOrReturn(getExtensionField(extension, "code", context)),
        attrs: Object.fromEntries(extensionAttributes.map(buildAttributeSpec))
      }), parseHTML = callOrReturn(getExtensionField(extension, "parseHTML", context));
      parseHTML && (schema.parseDOM = parseHTML.map((parseRule) => injectExtensionAttributesToParseRule(parseRule, extensionAttributes)));
      let renderHTML = getExtensionField(extension, "renderHTML", context);
      return renderHTML && (schema.toDOM = (mark) => renderHTML({
        mark,
        HTMLAttributes: getRenderedAttributes(mark, extensionAttributes)
      })), [extension.name, schema];
    }))
  };
}
function getSchemaByResolvedExtensions(extensions, editor2, schemaSpec) {
  if (schemaSpec === void 0) return new Schema(getSchemaSpecByResolvedExtensions(extensions, editor2));
  let duplicates = findDuplicates(extensions.filter((extension) => extension.type !== "extension").map((extension) => extension.name));
  if (duplicates.length) throw new RangeError(`Duplicate local schema types: ${duplicates.join(", ")}`);
  let external = new Schema(schemaSpec), local = getSchemaSpecByResolvedExtensions(extensions, editor2, getSchemaAttributes(getAttributesFromExtensions(extensions), external));
  return new Schema(mergeSchemaSpec(local, external));
}
function sortExtensions(extensions) {
  return extensions.sort((a, b) => {
    let priorityA = getExtensionField(a, "priority") || 100, priorityB = getExtensionField(b, "priority") || 100;
    return priorityA > priorityB ? -1 : priorityA < priorityB ? 1 : 0;
  });
}
function resolveExtensions(extensions) {
  let resolvedExtensions = sortExtensions(flattenExtensions(extensions)), duplicatedNames = findDuplicates(resolvedExtensions.map((extension) => extension.name));
  return duplicatedNames.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${duplicatedNames.map((item) => `'${item}'`).join(", ")}]. This can lead to issues.`), resolvedExtensions;
}
function getTextBetween(startNode, range, options) {
  let { from: from2, to } = range, { blockSeparator = `

`, textSerializers = {} } = options || {}, text2 = "";
  return startNode.nodesBetween(from2, to, (node, pos, parent, index) => {
    node.isBlock && pos > from2 && (text2 += blockSeparator);
    let textSerializer = textSerializers?.[node.type.name];
    if (textSerializer)
      return parent && (text2 += textSerializer({
        node,
        pos,
        parent,
        index,
        range
      })), !1;
    if (node.isText) {
      var _node$text;
      text2 += node == null || (_node$text = node.text) === null || _node$text === void 0 ? void 0 : _node$text.slice(Math.max(from2, pos) - pos, to - pos);
    }
  }), text2;
}
function getText2(node, options) {
  return getTextBetween(node, {
    from: 0,
    to: node.content.size
  }, options);
}
function getTextSerializersFromSchema(schema) {
  return Object.fromEntries(Object.entries(schema.nodes).filter(([, node]) => node.spec.toText).map(([name, node]) => [name, node.spec.toText]));
}
function getNodeAttributes(state, typeOrName) {
  let type = getNodeType(typeOrName, state.schema), { from: from2, to } = state.selection, nodes = [];
  state.doc.nodesBetween(from2, to, (node2) => {
    nodes.push(node2);
  });
  let node = nodes.reverse().find((nodeItem) => nodeItem.type.name === type.name);
  return node ? { ...node.attrs } : {};
}
function getAttributes(state, typeOrName) {
  let schemaType = getSchemaTypeNameByName(typeof typeOrName == "string" ? typeOrName : typeOrName.name, state.schema);
  return schemaType === "node" ? getNodeAttributes(state, typeOrName) : schemaType === "mark" ? getMarkAttributes(state, typeOrName) : {};
}
function removeDuplicates(array, by = JSON.stringify) {
  let seen = {};
  return array.filter((item) => {
    let key4 = by(item);
    return Object.prototype.hasOwnProperty.call(seen, key4) ? !1 : seen[key4] = !0;
  });
}
function simplifyChangedRanges(changes) {
  let uniqueChanges = removeDuplicates(changes);
  return uniqueChanges.length === 1 ? uniqueChanges : uniqueChanges.filter((change, index) => !uniqueChanges.filter((_, i) => i !== index).some((otherChange) => change.oldRange.from >= otherChange.oldRange.from && change.oldRange.to <= otherChange.oldRange.to && change.newRange.from >= otherChange.newRange.from && change.newRange.to <= otherChange.newRange.to));
}
function getChangedRanges(transform) {
  let { mapping, steps } = transform, changes = [], inverted = mapping.invert();
  return mapping.maps.forEach((stepMap, index) => {
    let ranges = [];
    if (stepMap.ranges.length)
      stepMap.forEach((from2, to) => {
        ranges.push({
          from: from2,
          to
        });
      });
    else {
      let { from: from2, to } = steps[index];
      if (from2 === void 0 || to === void 0) return;
      ranges.push({
        from: from2,
        to
      });
    }
    let rest = mapping.slice(index);
    ranges.forEach(({ from: from2, to }) => {
      let newStart = rest.map(from2, -1), newEnd = rest.map(to), oldStart = inverted.map(newStart, -1), oldEnd = inverted.map(newEnd);
      changes.push({
        oldRange: {
          from: oldStart,
          to: oldEnd
        },
        newRange: {
          from: newStart,
          to: newEnd
        }
      });
    });
  }), simplifyChangedRanges(changes);
}
function getMarksBetween(from2, to, doc3) {
  let marks = [];
  return from2 === to ? doc3.resolve(from2).marks().forEach((mark) => {
    let range = getMarkRange(doc3.resolve(from2), mark.type);
    range && marks.push({
      mark,
      ...range
    });
  }) : doc3.nodesBetween(from2, to, (node, pos) => {
    !node || node?.nodeSize === void 0 || marks.push(...node.marks.map((mark) => ({
      from: pos,
      to: pos + node.nodeSize,
      mark
    })));
  }), marks;
}
var getNodeAtPosition = (state, typeOrName, pos, maxDepth = 20) => {
  let $pos = state.doc.resolve(pos), currentDepth = maxDepth, node = null;
  for (; currentDepth > 0 && node === null; ) {
    let currentNode = $pos.node(currentDepth);
    currentNode?.type.name === typeOrName ? node = currentNode : currentDepth -= 1;
  }
  return [node, currentDepth];
}, getPreviousBlockSibling = ($pos) => {
  let parentDepth = $pos.depth - 1;
  if (parentDepth < 0) return null;
  let index = $pos.index(parentDepth);
  return index === 0 ? null : $pos.node(parentDepth).child(index - 1);
};
function getSchemaTypeByName(name, schema) {
  return schema.nodes[name] || schema.marks[name] || null;
}
function getSplittedAttributes(extensionAttributes, typeName, attributes) {
  return Object.fromEntries(Object.entries(attributes).filter(([name]) => {
    let extensionAttribute = extensionAttributes.find((item) => item.type === typeName && item.name === name);
    return extensionAttribute ? extensionAttribute.attribute.keepOnSplit : !1;
  }));
}
var getTextContentFromNodes = ($from, maxMatch = 500) => {
  let textBefore = "", sliceEndPos = $from.parentOffset;
  return $from.parent.nodesBetween(Math.max(0, sliceEndPos - maxMatch), sliceEndPos, (node, pos, parent, index) => {
    var _node$type$spec$toTex, _node$type$spec;
    let chunk = ((_node$type$spec$toTex = (_node$type$spec = node.type.spec).toText) === null || _node$type$spec$toTex === void 0 ? void 0 : _node$type$spec$toTex.call(_node$type$spec, {
      node,
      pos,
      parent,
      index
    })) || node.textContent || "%leaf%";
    textBefore += node.isAtom && !node.isText ? chunk : chunk.slice(0, Math.max(0, sliceEndPos - pos));
  }), textBefore;
};
function isMarkActive(state, typeOrName, attributes = {}) {
  let { empty: empty2, ranges } = state.selection, type = typeOrName ? getMarkType(typeOrName, state.schema) : null;
  if (empty2) return !!(state.storedMarks || state.selection.$from.marks()).filter((mark) => type ? type.name === mark.type.name : !0).find((mark) => objectIncludes(mark.attrs, attributes, { strict: !1 }));
  let selectionRange = 0, markRanges = [];
  if (ranges.forEach(({ $from, $to }) => {
    let from2 = $from.pos, to = $to.pos;
    state.doc.nodesBetween(from2, to, (node, pos) => {
      if (type && node.inlineContent && !node.type.allowsMarkType(type)) return !1;
      if (!node.isText && !node.marks.length) return;
      let relativeFrom = Math.max(from2, pos), relativeTo = Math.min(to, pos + node.nodeSize), range = relativeTo - relativeFrom;
      selectionRange += range, markRanges.push(...node.marks.map((mark) => ({
        mark,
        from: relativeFrom,
        to: relativeTo
      })));
    });
  }), selectionRange === 0) return !1;
  let matchedRange = markRanges.filter((markRange) => type ? type.name === markRange.mark.type.name : !0).filter((markRange) => objectIncludes(markRange.mark.attrs, attributes, { strict: !1 })).reduce((sum, markRange) => sum + markRange.to - markRange.from, 0), excludedRange = markRanges.filter((markRange) => type ? markRange.mark.type !== type && markRange.mark.type.excludes(type) : !0).reduce((sum, markRange) => sum + markRange.to - markRange.from, 0);
  return (matchedRange > 0 ? matchedRange + excludedRange : matchedRange) >= selectionRange;
}
function isActive(state, name, attributes = {}) {
  if (!name) return isNodeActive(state, null, attributes) || isMarkActive(state, null, attributes);
  let schemaType = getSchemaTypeNameByName(name, state.schema);
  return schemaType === "node" ? isNodeActive(state, name, attributes) : schemaType === "mark" ? isMarkActive(state, name, attributes) : !1;
}
var isAtEndOfNode = (state, nodeType) => {
  let { $from, $to, $anchor } = state.selection;
  if (nodeType) {
    let parentNode2 = findParentNode((node) => node.type.name === nodeType)(state.selection);
    if (!parentNode2) return !1;
    let $parentPos = state.doc.resolve(parentNode2.pos + 1);
    return $anchor.pos + 1 === $parentPos.end();
  }
  return !($to.parentOffset < $to.parent.nodeSize - 2 || $from.pos !== $to.pos);
}, isAtStartOfNode = (state) => {
  let { $from, $to } = state.selection;
  return !($from.parentOffset > 0 || $from.pos !== $to.pos);
};
function isExtensionRulesEnabled(extension, enabled) {
  return Array.isArray(enabled) ? enabled.some((enabledExtension) => (typeof enabledExtension == "string" ? enabledExtension : enabledExtension.name) === extension.name) : enabled;
}
function isList(name, extensions) {
  let { nodeExtensions } = splitExtensions(extensions), extension = nodeExtensions.find((item) => item.name === name);
  if (!extension) return !1;
  let group = callOrReturn(getExtensionField(extension, "group", {
    name: extension.name,
    options: extension.options,
    storage: extension.storage
  }));
  return typeof group != "string" ? !1 : group.split(" ").includes("list");
}
function isNodeEmpty(node, { checkChildren = !0, ignoreWhitespace = !1 } = {}) {
  if (ignoreWhitespace) {
    if (node.type.name === "hardBreak") return !0;
    if (node.isText) {
      var _node$text;
      return !/\S/.test((_node$text = node.text) !== null && _node$text !== void 0 ? _node$text : "");
    }
  }
  if (node.isText) return !node.text;
  if (node.isAtom || node.isLeaf) return !1;
  if (node.content.childCount === 0) return !0;
  if (checkChildren) {
    let isContentEmpty = !0;
    return node.content.forEach((childNode) => {
      isContentEmpty !== !1 && (isNodeEmpty(childNode, {
        ignoreWhitespace,
        checkChildren
      }) || (isContentEmpty = !1));
    }), isContentEmpty;
  }
  return !1;
}
function isNodeSelection(value) {
  return value instanceof NodeSelection;
}
function isProseMirrorStep(value) {
  if (value === null || typeof value != "object") return !1;
  let step = value;
  return !(typeof step.apply != "function" || typeof step.getMap != "function" || typeof step.invert != "function" || typeof step.map != "function" || typeof step.merge != "function" || typeof step.toJSON != "function");
}
function isProseMirrorReplaceStep(value) {
  if (value === null || typeof value != "object") return !1;
  let step = value;
  if (!isProseMirrorStep(step)) return !1;
  let json = step.toJSON();
  return !(json === null || typeof json != "object" || json.stepType !== "replace");
}
var MappablePosition = class MappablePosition2 {
  constructor(position) {
    this.position = position;
  }
  /**
  * Creates a MappablePosition from a JSON object.
  */
  static fromJSON(json) {
    return new MappablePosition2(json.position);
  }
  /**
  * Converts the MappablePosition to a JSON object.
  */
  toJSON() {
    return { position: this.position };
  }
};
function getUpdatedPosition(position, transaction) {
  let mapResult = transaction.mapping.mapResult(position.position);
  return {
    position: new MappablePosition(mapResult.pos),
    mapResult
  };
}
function createMappablePosition(position) {
  return new MappablePosition(position);
}
function canSetMark(state, tr2, newMarkType) {
  let { selection } = tr2, cursor = null;
  if (isTextSelection(selection) && (cursor = selection.$cursor), cursor) {
    var _state$storedMarks;
    let currentMarks = (_state$storedMarks = state.storedMarks) !== null && _state$storedMarks !== void 0 ? _state$storedMarks : cursor.marks();
    return cursor.parent.type.allowsMarkType(newMarkType) && (!!newMarkType.isInSet(currentMarks) || !currentMarks.some((mark) => mark.type.excludes(newMarkType)));
  }
  let { ranges } = selection;
  return ranges.some(({ $from, $to }) => {
    let someNodeSupportsMark = $from.depth === 0 ? state.doc.inlineContent && state.doc.type.allowsMarkType(newMarkType) : !1;
    return state.doc.nodesBetween($from.pos, $to.pos, (node, _pos, parent) => {
      if (someNodeSupportsMark) return !1;
      if (node.isInline) {
        let parentAllowsMarkType = !parent || parent.type.allowsMarkType(newMarkType), currentMarksAllowMarkType = !!newMarkType.isInSet(node.marks) || !node.marks.some((otherMark) => otherMark.type.excludes(newMarkType));
        someNodeSupportsMark = parentAllowsMarkType && currentMarksAllowMarkType;
      }
      return !someNodeSupportsMark;
    }), someNodeSupportsMark;
  });
}
var setMark = (typeOrName, attributes = {}) => ({ tr: tr2, state, dispatch }) => {
  let { selection } = tr2, { empty: empty2, ranges } = selection, type = getMarkType(typeOrName, state.schema);
  if (dispatch)
    if (empty2) {
      let oldAttributes = getMarkAttributes(state, type);
      tr2.addStoredMark(type.create({
        ...oldAttributes,
        ...attributes
      }));
    } else ranges.forEach((range) => {
      let from2 = range.$from.pos, to = range.$to.pos;
      state.doc.nodesBetween(from2, to, (node, pos) => {
        let trimmedFrom = Math.max(pos, from2), trimmedTo = Math.min(pos + node.nodeSize, to);
        node.marks.find((mark) => mark.type === type) ? node.marks.forEach((mark) => {
          type === mark.type && tr2.addMark(trimmedFrom, trimmedTo, type.create({
            ...mark.attrs,
            ...attributes
          }));
        }) : tr2.addMark(trimmedFrom, trimmedTo, type.create(attributes));
      });
    });
  return canSetMark(state, tr2, type);
}, setMeta = (key4, value) => ({ tr: tr2 }) => (tr2.setMeta(key4, value), !0), setNode = (typeOrName, attributes = {}) => ({ state, dispatch, chain }) => {
  let type = getNodeType(typeOrName, state.schema), attributesToCopy;
  return state.selection.$anchor.sameParent(state.selection.$head) && (attributesToCopy = state.selection.$anchor.parent.attrs), type.isTextblock ? chain().command(({ commands }) => setBlockType2(type, {
    ...attributesToCopy,
    ...attributes
  })(state) ? !0 : commands.clearNodes()).command(({ state: updatedState }) => setBlockType2(type, {
    ...attributesToCopy,
    ...attributes
  })(updatedState, dispatch)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, setNodeSelection = (position) => ({ tr: tr2, dispatch }) => {
  if (dispatch) {
    let { doc: doc3 } = tr2, from2 = minMax(position, 0, doc3.content.size), selection = NodeSelection.create(doc3, from2);
    tr2.setSelection(selection);
  }
  return !0;
}, setTextDirection = (direction, position) => ({ tr: tr2, state, dispatch }) => {
  let { selection } = state, from2, to;
  return typeof position == "number" ? (from2 = position, to = position) : position && "from" in position && "to" in position ? (from2 = position.from, to = position.to) : (from2 = selection.from, to = selection.to), dispatch && tr2.doc.nodesBetween(from2, to, (node, pos) => {
    node.isText || tr2.setNodeMarkup(pos, void 0, {
      ...node.attrs,
      dir: direction
    });
  }), !0;
}, setTextSelection = (position) => ({ tr: tr2, dispatch }) => {
  if (dispatch) {
    let { doc: doc3 } = tr2, { from: from2, to } = typeof position == "number" ? {
      from: position,
      to: position
    } : position, minPos = TextSelection.atStart(doc3).from, maxPos = TextSelection.atEnd(doc3).to, resolvedFrom = minMax(from2, minPos, maxPos), resolvedEnd = minMax(to, minPos, maxPos), selection = TextSelection.create(doc3, resolvedFrom, resolvedEnd);
    tr2.setSelection(selection);
  }
  return !0;
}, sinkListItem$1 = (typeOrName) => ({ state, dispatch }) => {
  let type = getNodeType(typeOrName, state.schema);
  return sinkListItem(type)(state, dispatch);
};
function ensureMarks(state, splittableMarks) {
  let marks = state.storedMarks || state.selection.$to.parentOffset && state.selection.$from.marks();
  if (marks) {
    let filteredMarks = marks.filter((mark) => splittableMarks?.includes(mark.type.name));
    state.tr.ensureMarks(filteredMarks);
  }
}
var splitBlock2 = ({ keepMarks = !0 } = {}) => ({ tr: tr2, state, dispatch, editor: editor2 }) => {
  let { selection, doc: doc3 } = tr2, { $from, $to } = selection, extensionAttributes = editor2.extensionManager.attributes, newAttributes = getSplittedAttributes(extensionAttributes, $from.node().type.name, $from.node().attrs);
  if (selection instanceof NodeSelection && selection.node.isBlock)
    return !$from.parentOffset || !canSplit(doc3, $from.pos) ? !1 : (dispatch && (keepMarks && ensureMarks(state, editor2.extensionManager.splittableMarks), tr2.split($from.pos).scrollIntoView()), !0);
  if (!$from.parent.isBlock) return !1;
  let atEnd = $to.parentOffset === $to.parent.content.size, deflt = $from.depth === 0 ? void 0 : defaultBlockAt2($from.node(-1).contentMatchAt($from.indexAfter(-1))), types = atEnd && deflt ? [{
    type: deflt,
    attrs: newAttributes
  }] : void 0, deletedTr = selection instanceof TextSelection && !selection.empty ? EditorState.create({
    doc: tr2.doc,
    selection
  }).tr.deleteSelection() : null, splitDoc = deletedTr ? deletedTr.doc : tr2.doc, splitPos = deletedTr ? deletedTr.mapping.map($from.pos) : $from.pos, can = canSplit(splitDoc, splitPos, 1, types);
  if (!types && !can && canSplit(splitDoc, splitPos, 1, deflt ? [{ type: deflt }] : void 0) && (can = !0, types = deflt ? [{
    type: deflt,
    attrs: newAttributes
  }] : void 0), dispatch) {
    if (can) {
      let mapFrom = tr2.steps.length;
      if (selection instanceof TextSelection && tr2.deleteSelection(), tr2.split(tr2.mapping.slice(mapFrom).map($from.pos), 1, types), deflt && !atEnd && !$from.parentOffset && $from.parent.type !== deflt) {
        let first2 = tr2.mapping.slice(mapFrom).map($from.before()), $first = tr2.doc.resolve(first2);
        $from.node(-1).canReplaceWith($first.index(), $first.index() + 1, deflt) && tr2.setNodeMarkup(tr2.mapping.slice(mapFrom).map($from.before()), deflt);
      }
    }
    keepMarks && ensureMarks(state, editor2.extensionManager.splittableMarks), tr2.scrollIntoView();
  }
  return can;
}, splitListItem = (typeOrName, overrideAttrs = {}) => ({ tr: tr2, state, dispatch, editor: editor2 }) => {
  let type = getNodeType(typeOrName, state.schema), { $from, $to } = state.selection, node = state.selection.node;
  if (node && node.isBlock || $from.depth < 2 || !$from.sameParent($to)) return !1;
  let grandParent = $from.node(-1);
  if (grandParent.type !== type) return !1;
  let extensionAttributes = editor2.extensionManager.attributes;
  if ($from.parent.content.size === 0 && $from.node(-1).childCount === $from.indexAfter(-1)) {
    if ($from.depth === 2 || $from.node(-3).type !== type || $from.index(-2) !== $from.node(-2).childCount - 1) return !1;
    if (dispatch) {
      var _type$contentMatch$de;
      let wrap2 = Fragment.empty, depthBefore = $from.index(-1) ? 1 : $from.index(-2) ? 2 : 3;
      for (let d = $from.depth - depthBefore; d >= $from.depth - 3; d -= 1) wrap2 = Fragment.from($from.node(d).copy(wrap2));
      let depthAfter = $from.indexAfter(-1) < $from.node(-2).childCount ? 1 : $from.indexAfter(-2) < $from.node(-3).childCount ? 2 : 3, newNextTypeAttributes2 = {
        ...getSplittedAttributes(extensionAttributes, $from.node().type.name, $from.node().attrs),
        ...overrideAttrs
      }, nextType2 = ((_type$contentMatch$de = type.contentMatch.defaultType) === null || _type$contentMatch$de === void 0 ? void 0 : _type$contentMatch$de.createAndFill(newNextTypeAttributes2)) || void 0;
      wrap2 = wrap2.append(Fragment.from(type.createAndFill(null, nextType2) || void 0));
      let start2 = $from.before($from.depth - (depthBefore - 1));
      tr2.replace(start2, $from.after(-depthAfter), new Slice(wrap2, 4 - depthBefore, 0));
      let sel = -1;
      tr2.doc.nodesBetween(start2, tr2.doc.content.size, (n, pos) => {
        if (sel > -1) return !1;
        n.isTextblock && n.content.size === 0 && (sel = pos + 1);
      }), sel > -1 && tr2.setSelection(TextSelection.near(tr2.doc.resolve(sel))), tr2.scrollIntoView();
    }
    return !0;
  }
  let nextType = $to.pos === $from.end() ? grandParent.contentMatchAt(0).defaultType : null, newTypeAttributes = {
    ...getSplittedAttributes(extensionAttributes, grandParent.type.name, grandParent.attrs),
    ...overrideAttrs
  }, newNextTypeAttributes = {
    ...getSplittedAttributes(extensionAttributes, $from.node().type.name, $from.node().attrs),
    ...overrideAttrs
  }, splitsAtStartOfItem = $from.parentOffset === 0 && $from.index(-1) === 0, itemStart = $from.before(-1);
  tr2.delete($from.pos, $to.pos);
  let trailingTypeAttributes = splitsAtStartOfItem ? grandParent.attrs : newTypeAttributes, types = nextType ? [{
    type,
    attrs: trailingTypeAttributes
  }, {
    type: nextType,
    attrs: newNextTypeAttributes
  }] : [{
    type,
    attrs: trailingTypeAttributes
  }];
  if (!canSplit(tr2.doc, $from.pos, 2)) return !1;
  if (dispatch) {
    let { selection, storedMarks } = state, { splittableMarks } = editor2.extensionManager, marks = storedMarks || selection.$to.parentOffset && selection.$from.marks();
    if (tr2.split($from.pos, 2, types).scrollIntoView(), splitsAtStartOfItem && tr2.setNodeMarkup(itemStart, void 0, newTypeAttributes), !marks || !dispatch) return !0;
    let filteredMarks = marks.filter((mark) => splittableMarks.includes(mark.type.name));
    tr2.ensureMarks(filteredMarks);
  }
  return !0;
};
function createNode(type, content, attrs) {
  if (!type.validContent(content)) return null;
  try {
    return type.create(attrs, content);
  } catch {
    return null;
  }
}
function flushPendingContent(state, itemType) {
  if (state.pendingContent.length === 0) return !0;
  let item = createNode(itemType, Fragment.from(state.pendingContent));
  return item ? (state.items.push(item), state.pendingContent = [], !0) : !1;
}
function appendContentNode(node, state, itemType) {
  return itemType.validContent(Fragment.from([...state.pendingContent, node])) ? (state.pendingContent.push(node), !0) : !flushPendingContent(state, itemType) || !itemType.validContent(Fragment.from(node)) ? !1 : (state.pendingContent.push(node), !0);
}
function appendNestedList(sourceList, state, context, convertListItems2) {
  let nestedItems = convertListItems2(sourceList, context);
  if (!nestedItems) return !1;
  let nestedList = createNode(context.listType, Fragment.from(nestedItems), sourceList.attrs);
  return nestedList ? context.itemType.validContent(Fragment.from([...state.pendingContent, nestedList])) ? (state.pendingContent.push(nestedList), !0) : flushPendingContent(state, context.itemType) ? (state.items.push(...nestedItems), !0) : !1 : !1;
}
function convertListItem(sourceItem, context, convertListItems2) {
  let state = {
    items: [],
    pendingContent: []
  };
  for (let index = 0; index < sourceItem.childCount; index += 1) {
    let child = sourceItem.child(index);
    if (!(context.isListNode(child) ? appendNestedList(child, state, context, convertListItems2) : appendContentNode(child, state, context.itemType))) return null;
  }
  return flushPendingContent(state, context.itemType) ? state.items : null;
}
function convertListItems(sourceList, context) {
  let convertedItems = [];
  for (let index = 0; index < sourceList.childCount; index += 1) {
    let items = convertListItem(sourceList.child(index), context, convertListItems);
    if (!items) return null;
    convertedItems.push(...items);
  }
  return convertedItems;
}
function findNodePosition(root2, target) {
  let targetPos = null;
  return root2.descendants((node, pos) => node !== target ? !0 : (targetPos = pos, !1)), targetPos;
}
function normalizeListType(type) {
  return !type || type === "1" ? null : type;
}
function areListTypesCompatible(typeA, typeB) {
  return normalizeListType(typeA) === normalizeListType(typeB);
}
var joinListBackwards = (tr2, listType) => {
  let list = findParentNode((node) => node.type === listType)(tr2.selection);
  if (!list) return !0;
  let before = tr2.doc.resolve(Math.max(0, list.pos - 1)).before(list.depth);
  if (before === void 0) return !0;
  let nodeBefore = tr2.doc.nodeAt(before);
  return !(list.node.type === nodeBefore?.type && canJoin(tr2.doc, list.pos)) || !areListTypesCompatible(list.node.attrs.type, nodeBefore?.attrs.type) || tr2.join(list.pos), !0;
}, joinListForwards = (tr2, listType) => {
  let list = findParentNode((node) => node.type === listType)(tr2.selection);
  if (!list) return !0;
  let after = tr2.doc.resolve(list.start).after(list.depth);
  if (after === void 0) return !0;
  let nodeAfter = tr2.doc.nodeAt(after);
  return !(list.node.type === nodeAfter?.type && canJoin(tr2.doc, after)) || !areListTypesCompatible(list.node.attrs.type, nodeAfter?.attrs.type) || tr2.join(after), !0;
};
function createInnerSelectionForWholeDocList(tr2) {
  let doc3 = tr2.doc, list = doc3.firstChild;
  if (!list) return null;
  let $start = doc3.resolve(1), $end = doc3.resolve(list.nodeSize - 1);
  return TextSelection.between($start, $end);
}
var toggleList = (listTypeOrName, itemTypeOrName, keepMarks, attributes = {}) => ({ editor: editor2, tr: tr2, state, dispatch, chain, commands, can }) => {
  let { extensions, splittableMarks } = editor2.extensionManager, listType = getNodeType(listTypeOrName, state.schema), itemType = getNodeType(itemTypeOrName, state.schema), { selection, storedMarks } = state, { $from, $to } = selection, range = $from.blockRange($to), marks = storedMarks || selection.$to.parentOffset && selection.$from.marks();
  if (!range) return !1;
  let parentList = findParentNode((node) => isList(node.type.name, extensions))(selection), isAllSelection = selection.from === 0 && selection.to === state.doc.content.size, topLevelNodes = state.doc.content.content, soleTopLevelNode = topLevelNodes.length === 1 ? topLevelNodes[0] : null, allSelectionList = isAllSelection && soleTopLevelNode && isList(soleTopLevelNode.type.name, extensions) ? {
    node: soleTopLevelNode,
    pos: 0,
    depth: 0
  } : null, currentList = parentList ?? allSelectionList, isInsideExistingList = !!parentList && range.depth >= 1 && range.depth - parentList.depth <= 1, hasWholeDocSelectedList = !!allSelectionList;
  if ((isInsideExistingList || hasWholeDocSelectedList) && currentList) {
    if (currentList.node.type === listType)
      return isAllSelection && hasWholeDocSelectedList ? chain().command(({ tr: trx, dispatch: disp }) => {
        let nextSelection = createInnerSelectionForWholeDocList(trx);
        return nextSelection ? (trx.setSelection(nextSelection), disp && disp(trx), !0) : !1;
      }).liftListItem(itemType).run() : commands.liftListItem(itemType);
    if (isList(currentList.node.type.name, extensions) && listType.validContent(currentList.node.content)) return chain().command(() => (tr2.setNodeMarkup(currentList.pos, listType), !0)).command(() => joinListBackwards(tr2, listType)).command(() => joinListForwards(tr2, listType)).run();
    if (isList(currentList.node.type.name, extensions)) {
      var _currentList$node$fir;
      let currentItemType = (_currentList$node$fir = currentList.node.firstChild) === null || _currentList$node$fir === void 0 ? void 0 : _currentList$node$fir.type;
      if (currentItemType && currentItemType !== itemType) {
        let convertedItems = convertListItems(currentList.node, {
          listType,
          itemType,
          isListNode: (node) => isList(node.type.name, extensions)
        }), convertedContent = convertedItems ? Fragment.from(convertedItems) : null;
        return !convertedContent || !listType.validContent(convertedContent) ? !1 : chain().command(() => {
          let { $anchor, $head } = tr2.selection, anchorParent = $anchor.parent, headParent = $head.parent, anchorOffset = $anchor.parentOffset, headOffset = $head.parentOffset, newList;
          try {
            newList = listType.create(attributes, convertedContent);
          } catch {
            return !1;
          }
          if (tr2.replaceWith(currentList.pos, currentList.pos + currentList.node.nodeSize, newList), anchorParent.inlineContent && headParent.inlineContent) {
            let anchorParentPos = findNodePosition(newList, anchorParent), headParentPos = findNodePosition(newList, headParent);
            if (anchorParentPos !== null && headParentPos !== null) {
              let anchor = currentList.pos + anchorParentPos + 2 + anchorOffset, head = currentList.pos + headParentPos + 2 + headOffset;
              tr2.setSelection(TextSelection.create(tr2.doc, anchor, head));
            }
          }
          return !0;
        }).command(() => joinListBackwards(tr2, listType)).command(() => joinListForwards(tr2, listType)).run();
      }
    }
  }
  return !keepMarks || !marks || !dispatch ? chain().command(() => can().wrapInList(listType, attributes) ? !0 : commands.clearNodes()).wrapInList(listType, attributes).command(() => joinListBackwards(tr2, listType)).command(() => joinListForwards(tr2, listType)).run() : chain().command(() => {
    let canWrapInList = can().wrapInList(listType, attributes), filteredMarks = marks.filter((mark) => splittableMarks.includes(mark.type.name));
    return tr2.ensureMarks(filteredMarks), canWrapInList ? !0 : commands.clearNodes();
  }).wrapInList(listType, attributes).command(() => joinListBackwards(tr2, listType)).command(() => joinListForwards(tr2, listType)).run();
}, toggleMark = (typeOrName, attributes = {}, options = {}) => ({ state, commands }) => {
  let { extendEmptyMarkRange = !1 } = options, type = getMarkType(typeOrName, state.schema);
  return isMarkActive(state, type, attributes) ? commands.unsetMark(type, { extendEmptyMarkRange }) : commands.setMark(type, attributes);
}, toggleNode = (typeOrName, toggleTypeOrName, attributes = {}) => ({ state, commands }) => {
  let type = getNodeType(typeOrName, state.schema), toggleType = getNodeType(toggleTypeOrName, state.schema), isActive2 = isNodeActive(state, type, attributes), attributesToCopy;
  return state.selection.$anchor.sameParent(state.selection.$head) && (attributesToCopy = state.selection.$anchor.parent.attrs), isActive2 ? commands.setNode(toggleType, attributesToCopy) : commands.setNode(type, {
    ...attributesToCopy,
    ...attributes
  });
}, toggleWrap = (typeOrName, attributes = {}) => ({ state, commands }) => {
  let type = getNodeType(typeOrName, state.schema);
  return isNodeActive(state, type, attributes) ? commands.lift(type) : commands.wrapIn(type, attributes);
}, undoInputRule = () => ({ state, dispatch }) => {
  let plugins = state.plugins;
  for (let i = 0; i < plugins.length; i += 1) {
    let plugin = plugins[i], undoable;
    if (plugin.spec.isInputRules && (undoable = plugin.getState(state))) {
      if (dispatch) {
        let tr2 = state.tr, toUndo = undoable.transform;
        for (let j2 = toUndo.steps.length - 1; j2 >= 0; j2 -= 1) tr2.step(toUndo.steps[j2].invert(toUndo.docs[j2]));
        if (undoable.text) {
          let marks = tr2.doc.resolve(undoable.from).marks();
          tr2.replaceWith(undoable.from, undoable.to, state.schema.text(undoable.text, marks));
        } else tr2.delete(undoable.from, undoable.to);
      }
      return !0;
    }
  }
  return !1;
}, unsetAllMarks = (options = {}) => ({ tr: tr2, dispatch, editor: editor2 }) => {
  let { ignoreClearable = !1 } = options, { selection } = tr2, { empty: empty2, ranges } = selection;
  if (empty2) return !0;
  let { nonClearableMarks } = editor2.extensionManager;
  if (dispatch) {
    let clearableMarkTypes = Object.values(editor2.schema.marks).filter((markType) => ignoreClearable || !nonClearableMarks.includes(markType.name));
    ranges.forEach((range) => {
      for (let markType of clearableMarkTypes) tr2.removeMark(range.$from.pos, range.$to.pos, markType);
    });
  }
  return !0;
}, unsetMark = (typeOrName, options = {}) => ({ tr: tr2, state, dispatch }) => {
  let { extendEmptyMarkRange = !1 } = options, { selection } = tr2, type = getMarkType(typeOrName, state.schema), { $from, empty: empty2, ranges } = selection;
  if (!dispatch) return !0;
  if (empty2 && extendEmptyMarkRange) {
    var _$from$marks$find;
    let { from: from2, to } = selection, range = getMarkRange($from, type, (_$from$marks$find = $from.marks().find((mark) => mark.type === type)) === null || _$from$marks$find === void 0 ? void 0 : _$from$marks$find.attrs);
    range && (from2 = range.from, to = range.to), tr2.removeMark(from2, to, type);
  } else ranges.forEach((range) => {
    tr2.removeMark(range.$from.pos, range.$to.pos, type);
  });
  return tr2.removeStoredMark(type), !0;
}, unsetTextDirection = (position) => ({ tr: tr2, state, dispatch }) => {
  let { selection } = state, from2, to;
  return typeof position == "number" ? (from2 = position, to = position) : position && "from" in position && "to" in position ? (from2 = position.from, to = position.to) : (from2 = selection.from, to = selection.to), dispatch && tr2.doc.nodesBetween(from2, to, (node, pos) => {
    if (node.isText) return;
    let newAttrs = { ...node.attrs };
    delete newAttrs.dir, tr2.setNodeMarkup(pos, void 0, newAttrs);
  }), !0;
}, updateAttributes = (typeOrName, attributes = {}) => ({ tr: tr2, state, dispatch }) => {
  let nodeType = null, markType = null, schemaType = getSchemaTypeNameByName(typeof typeOrName == "string" ? typeOrName : typeOrName.name, state.schema);
  if (!schemaType) return !1;
  schemaType === "node" && (nodeType = getNodeType(typeOrName, state.schema)), schemaType === "mark" && (markType = getMarkType(typeOrName, state.schema));
  let canUpdate = !1;
  return tr2.selection.ranges.forEach((range) => {
    let from2 = range.$from.pos, to = range.$to.pos, lastPos, lastNode, trimmedFrom, trimmedTo;
    tr2.selection.empty ? state.doc.nodesBetween(from2, to, (node, pos) => {
      nodeType && nodeType === node.type && (canUpdate = !0, trimmedFrom = Math.max(pos, from2), trimmedTo = Math.min(pos + node.nodeSize, to), lastPos = pos, lastNode = node);
    }) : state.doc.nodesBetween(from2, to, (node, pos) => {
      pos < from2 && nodeType && nodeType === node.type && (canUpdate = !0, trimmedFrom = Math.max(pos, from2), trimmedTo = Math.min(pos + node.nodeSize, to), lastPos = pos, lastNode = node), pos >= from2 && pos <= to && (nodeType && nodeType === node.type && (canUpdate = !0, dispatch && tr2.setNodeMarkup(pos, void 0, {
        ...node.attrs,
        ...attributes
      })), markType && node.marks.length && node.marks.forEach((mark) => {
        if (markType === mark.type && (canUpdate = !0, dispatch)) {
          let trimmedFrom2 = Math.max(pos, from2), trimmedTo2 = Math.min(pos + node.nodeSize, to);
          tr2.addMark(trimmedFrom2, trimmedTo2, markType.create({
            ...mark.attrs,
            ...attributes
          }));
        }
      }));
    }), lastNode && (lastPos !== void 0 && dispatch && tr2.setNodeMarkup(lastPos, void 0, {
      ...lastNode.attrs,
      ...attributes
    }), markType && lastNode.marks.length && lastNode.marks.forEach((mark) => {
      markType === mark.type && dispatch && tr2.addMark(trimmedFrom, trimmedTo, markType.create({
        ...mark.attrs,
        ...attributes
      }));
    }));
  }), canUpdate;
}, DECORATION_MANAGER_PLUGIN_KEY = new PluginKey("__tiptap_decorations__"), updateDecorations = (extensionName) => ({ tr: tr2, dispatch }) => (dispatch && tr2.setMeta(DECORATION_MANAGER_PLUGIN_KEY, {
  type: "force",
  name: extensionName
}), !0), wrapIn$1 = (typeOrName, attributes = {}) => ({ state, dispatch }) => {
  let type = getNodeType(typeOrName, state.schema);
  return wrapIn(type, attributes)(state, dispatch);
}, wrapInList$1 = (typeOrName, attributes = {}) => ({ state, dispatch }) => {
  let type = getNodeType(typeOrName, state.schema);
  return wrapInList(type, attributes)(state, dispatch);
}, commands_exports = /* @__PURE__ */ __exportAll({
  blur: () => blur,
  clearContent: () => clearContent,
  clearNodes: () => clearNodes,
  command: () => command,
  createParagraphNear: () => createParagraphNear$1,
  cut: () => cut,
  deleteCurrentNode: () => deleteCurrentNode,
  deleteNode: () => deleteNode,
  deleteRange: () => deleteRange2,
  deleteSelection: () => deleteSelection2,
  enter: () => enter,
  exitCode: () => exitCode$1,
  extendMarkRange: () => extendMarkRange,
  first: () => first,
  focus: () => focus,
  forEach: () => forEach2,
  insertContent: () => insertContent,
  insertContentAt: () => insertContentAt,
  insertDefaultBlock: () => insertDefaultBlock,
  joinBackward: () => joinBackward$1,
  joinDown: () => joinDown$1,
  joinForward: () => joinForward$1,
  joinItemBackward: () => joinItemBackward,
  joinItemForward: () => joinItemForward,
  joinTextblockBackward: () => joinTextblockBackward$1,
  joinTextblockForward: () => joinTextblockForward$1,
  joinUp: () => joinUp$1,
  keyboardShortcut: () => keyboardShortcut,
  lift: () => lift$1,
  liftEmptyBlock: () => liftEmptyBlock$1,
  liftListItem: () => liftListItem$1,
  newlineInCode: () => newlineInCode$1,
  resetAttributes: () => resetAttributes,
  scrollIntoView: () => scrollIntoView,
  selectAll: () => selectAll2,
  selectNodeBackward: () => selectNodeBackward$1,
  selectNodeForward: () => selectNodeForward$1,
  selectParentNode: () => selectParentNode$1,
  selectTextblockEnd: () => selectTextblockEnd$1,
  selectTextblockStart: () => selectTextblockStart$1,
  setContent: () => setContent,
  setMark: () => setMark,
  setMeta: () => setMeta,
  setNode: () => setNode,
  setNodeSelection: () => setNodeSelection,
  setTextDirection: () => setTextDirection,
  setTextSelection: () => setTextSelection,
  sinkListItem: () => sinkListItem$1,
  splitBlock: () => splitBlock2,
  splitListItem: () => splitListItem,
  toggleList: () => toggleList,
  toggleMark: () => toggleMark,
  toggleNode: () => toggleNode,
  toggleWrap: () => toggleWrap,
  undoInputRule: () => undoInputRule,
  unsetAllMarks: () => unsetAllMarks,
  unsetMark: () => unsetMark,
  unsetTextDirection: () => unsetTextDirection,
  updateAttributes: () => updateAttributes,
  updateDecorations: () => updateDecorations,
  wrapIn: () => wrapIn$1,
  wrapInList: () => wrapInList$1
}), depthByEditor = /* @__PURE__ */ new WeakMap();
function runInDecorationApplyScope(editor2, callback) {
  var _depthByEditor$get;
  depthByEditor.set(editor2, ((_depthByEditor$get = depthByEditor.get(editor2)) !== null && _depthByEditor$get !== void 0 ? _depthByEditor$get : 0) + 1);
  try {
    return callback();
  } finally {
    var _depthByEditor$get2;
    let remaining = ((_depthByEditor$get2 = depthByEditor.get(editor2)) !== null && _depthByEditor$get2 !== void 0 ? _depthByEditor$get2 : 1) - 1;
    remaining > 0 ? depthByEditor.set(editor2, remaining) : depthByEditor.delete(editor2);
  }
}
function isInDecorationApplyScope(editor2) {
  return depthByEditor.has(editor2);
}
var EventEmitter = class {
  constructor() {
    this.callbacks = {};
  }
  on(event, fn2) {
    return this.callbacks[event] || (this.callbacks[event] = []), this.callbacks[event].push(fn2), this;
  }
  emit(event, ...args) {
    let callbacks = this.callbacks[event];
    return callbacks && callbacks.forEach((callback) => callback.apply(this, args)), this;
  }
  off(event, fn2) {
    let callbacks = this.callbacks[event];
    return callbacks && (fn2 ? this.callbacks[event] = callbacks.filter((callback) => callback !== fn2) : delete this.callbacks[event]), this;
  }
  once(event, fn2) {
    let onceFn = (...args) => {
      this.off(event, onceFn), fn2.apply(this, args);
    };
    return this.on(event, onceFn);
  }
  removeAllListeners() {
    this.callbacks = {};
  }
}, isDev = !1;
function isWidgetDecoration(decoration) {
  return decoration.kind === "widget";
}
function decorationsToPMDecorations(decorations, extensionName) {
  let pmDecorations = [], widgetKeys = /* @__PURE__ */ new Set();
  for (let decoration of decorations)
    decoration.kind === "widget" && isWidgetDecoration(decoration) && widgetKeys.add(decoration.key), pmDecorations.push(decoration.toPMDecoration(extensionName));
  return {
    decorations: pmDecorations,
    widgetKeys
  };
}
function buildDecorationSet(doc3, decorations, extensionName) {
  let { decorations: pmDecorations, widgetKeys } = decorationsToPMDecorations(decorations, extensionName);
  return {
    set: DecorationSet.create(doc3, pmDecorations),
    widgetKeys
  };
}
function rangeOwnsPosition({ position, from: from2, to, docSize }) {
  return position < from2 ? !1 : position < to ? !0 : position === to && to === docSize;
}
function filterOutOfRangeDecorations({ decorations, from: from2, to, docSize, extensionName, warnedExtensions }) {
  return decorations.filter((decoration) => rangeOwnsPosition({
    position: decoration.anchor,
    from: from2,
    to,
    docSize
  }) ? !0 : (decoration.anchor === to || warnedExtensions.has(extensionName) || (warnedExtensions.add(extensionName), console.warn(`[tiptap warn]: Extension "${extensionName}" returned a decoration outside the requested range [${from2}, ${to}). It was ignored.`)), !1));
}
function widgetKeyOf(decoration) {
  var _decoration$spec;
  let key4 = (_decoration$spec = decoration.spec) === null || _decoration$spec === void 0 ? void 0 : _decoration$spec.key;
  return typeof key4 == "string" ? key4 : void 0;
}
function findDuplicateWidgetKeys(decorationSet) {
  let extensionsByKey = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map();
  for (let decoration of decorationSet.find()) {
    var _extensionName, _extensionsByKey$get, _counts$get;
    let key4 = widgetKeyOf(decoration);
    if (!key4) continue;
    let extension = (_extensionName = decoration.spec.extensionName) !== null && _extensionName !== void 0 ? _extensionName : "unknown", extensions = (_extensionsByKey$get = extensionsByKey.get(key4)) !== null && _extensionsByKey$get !== void 0 ? _extensionsByKey$get : /* @__PURE__ */ new Set();
    extensions.add(extension), extensionsByKey.set(key4, extensions), counts.set(key4, ((_counts$get = counts.get(key4)) !== null && _counts$get !== void 0 ? _counts$get : 0) + 1);
  }
  return Array.from(extensionsByKey, ([key4, extensions]) => ({
    key: key4,
    extensions
  })).filter(({ key: key4 }) => {
    var _counts$get2;
    return ((_counts$get2 = counts.get(key4)) !== null && _counts$get2 !== void 0 ? _counts$get2 : 0) > 1;
  });
}
function isAttrStep(step) {
  return step.jsonID === "attr";
}
function hasResolvableChangedRange(step) {
  let hasMappedRange = !1;
  if (step.getMap().forEach(() => {
    hasMappedRange = !0;
  }), hasMappedRange || isAttrStep(step)) return !0;
  let positionalStep = step;
  return typeof positionalStep.from == "number" && typeof positionalStep.to == "number";
}
function blockRangeFor(doc3, changed) {
  let from2 = null, to = 0, nodeStart = 0;
  for (let index = 0; index < doc3.childCount && !(nodeStart > changed.to); index += 1) {
    let nodeEnd = nodeStart + doc3.child(index).nodeSize;
    nodeEnd >= changed.from && (from2 === null && (from2 = nodeStart), to = nodeEnd), nodeStart = nodeEnd;
  }
  return from2 === null ? null : {
    from: from2,
    to
  };
}
function getRebuildRanges(tr2, doc3) {
  if (tr2.steps.some((step) => !hasResolvableChangedRange(step))) return { type: "full" };
  let newRanges = getChangedRanges(tr2).map(({ newRange }) => newRange);
  tr2.steps.forEach((step, index) => {
    if (!isAttrStep(step)) return;
    let mapping = tr2.mapping.slice(index);
    newRanges.push({
      from: mapping.map(step.pos, -1),
      to: mapping.map(step.pos + 1)
    });
  });
  let ranges = [];
  for (let newRange of newRanges) {
    let blockRange = blockRangeFor(doc3, newRange);
    blockRange && ranges.push(blockRange);
  }
  ranges.sort((a, b) => a.from - b.from);
  let merged = [];
  for (let range of ranges) {
    let last = merged[merged.length - 1];
    last && range.from <= last.to ? last.to = Math.max(last.to, range.to) : merged.push({ ...range });
  }
  return {
    type: "ranges",
    ranges: merged
  };
}
function mapDecorationSet(set, mapping, doc3, widgetKeys) {
  return set.map(mapping, doc3, { onRemove: (removedSpec) => {
    let key4 = removedSpec?.key;
    typeof key4 == "string" && widgetKeys.delete(key4);
  } });
}
function mapDecorations(name, previous, tr2) {
  var _previous$decorationS, _previous$widgetKeysB;
  let previousSet = (_previous$decorationS = previous.decorationSetsByExtension[name]) !== null && _previous$decorationS !== void 0 ? _previous$decorationS : DecorationSet.empty, widgetKeys = new Set((_previous$widgetKeysB = previous.widgetKeysByExtension[name]) !== null && _previous$widgetKeysB !== void 0 ? _previous$widgetKeysB : []);
  return {
    set: mapDecorationSet(previousSet, tr2.mapping, tr2.doc, widgetKeys),
    widgetKeys
  };
}
function mergeDecorationSets(doc3, decorationSetsByExtension) {
  let allDecorations = Object.values(decorationSetsByExtension).flatMap((set) => set.find());
  return DecorationSet.create(doc3, allDecorations);
}
function unionWidgetKeys(widgetKeysByExtension) {
  let merged = /* @__PURE__ */ new Set();
  for (let keys2 of Object.values(widgetKeysByExtension)) for (let key4 of keys2) merged.add(key4);
  return merged;
}
function validateDecorationSpec(name, spec) {
  var _update;
  switch ((_update = spec.update) !== null && _update !== void 0 ? _update : "document") {
    case "document":
      if (spec.createInRange) throw new Error(`[tiptap error]: Extension "${name}" provides createInRange() but does not use the "changedRanges" decoration update strategy.`);
      return;
    case "changedRanges":
      if (!spec.createInRange) throw new Error(`[tiptap error]: Extension "${name}" uses the "changedRanges" decoration update strategy but does not provide createInRange().`);
      return;
    case "manual":
      if (spec.createInRange) throw new Error(`[tiptap error]: Extension "${name}" uses the "manual" decoration update strategy, which is not compatible with createInRange(). createInRange() requires the "changedRanges" strategy.`);
      if (spec.shouldUpdate) throw new Error(`[tiptap error]: Extension "${name}" cannot combine the "manual" decoration update strategy with shouldUpdate().`);
      return;
    default:
      throw new Error(`[tiptap error]: Extension "${name}" uses an unknown decoration update strategy. Expected "document", "changedRanges", or "manual".`);
  }
}
function shouldRecomputeDecoration(spec, props, forced) {
  return forced ? !0 : spec.update === "manual" ? !1 : spec.shouldUpdate ? spec.shouldUpdate(props) : props.tr.docChanged;
}
var EMPTY_KEYS = /* @__PURE__ */ new Set();
var DecorationManager = class {
  constructor(options) {
    this.warnedWidgetKeys = /* @__PURE__ */ new Set(), this.warnedOutOfRangeExtensions = /* @__PURE__ */ new Set(), this.handleBeforeTransaction = ({ nextState }) => {
      let state = DECORATION_MANAGER_PLUGIN_KEY.getState(nextState);
      state && this.warnDuplicateWidgetKeys(state);
    }, this.editor = options.editor, this.entries = this.resolveEntries(options.entries), this.entries.forEach(({ name, spec }) => validateDecorationSpec(name, spec)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction);
  }
  destroy() {
    this.editor.off("beforeTransaction", this.handleBeforeTransaction);
  }
  /**
  * Returns the set of live widget keys from all decoration extensions.
  * @returns A readonly set of widget keys
  */
  liveWidgetKeys() {
    var _DECORATION_MANAGER_P, _DECORATION_MANAGER_P2;
    return (_DECORATION_MANAGER_P = (_DECORATION_MANAGER_P2 = DECORATION_MANAGER_PLUGIN_KEY.getState(this.editor.state)) === null || _DECORATION_MANAGER_P2 === void 0 ? void 0 : _DECORATION_MANAGER_P2.widgetKeys) !== null && _DECORATION_MANAGER_P !== void 0 ? _DECORATION_MANAGER_P : EMPTY_KEYS;
  }
  /**
  * The mounted editor view, or `null` when destroyed. Decoration callbacks
  * must never receive the placeholder view `editor.view` falls back to.
  * @returns The mounted editor view, or `null`
  */
  get mountedView() {
    return this.editor.isDestroyed ? null : this.editor.view;
  }
  /**
  * Resolves decoration entries by calling the addDecorations function for each extension entry.
  * @param entries The decoration manager entries to resolve
  * @returns An array of resolved decoration entries
  */
  resolveEntries(entries) {
    let resolved = [];
    for (let { name, addDecorations } of entries) {
      let spec = addDecorations();
      spec && resolved.push({
        name,
        spec
      });
    }
    return resolved;
  }
  /**
  * Creates the ProseMirror plugin for managing decorations.
  * @returns A ProseMirror plugin with state management
  */
  createPlugin() {
    let { editor: editor2, entries } = this;
    return new Plugin({
      key: DECORATION_MANAGER_PLUGIN_KEY,
      state: {
        init: (_config, state) => {
          let decorationSetsByExtension = {}, widgetKeysByExtension = {};
          for (let { name, spec } of entries) {
            let { set, widgetKeys } = this.buildFullSet(name, spec, state);
            decorationSetsByExtension[name] = set, widgetKeysByExtension[name] = widgetKeys;
          }
          let managerState = {
            decorationSetsByExtension,
            widgetKeysByExtension,
            mergedDecorationSet: this.buildMergedSet(state.doc, decorationSetsByExtension),
            widgetKeys: unionWidgetKeys(widgetKeysByExtension)
          };
          return this.warnDuplicateWidgetKeys(managerState), managerState;
        },
        apply: (tr2, previous, oldState, newState) => {
          let meta = tr2.getMeta(DECORATION_MANAGER_PLUGIN_KEY), forceAll = meta?.type === "force" && !meta.name, forceName = meta?.type === "force" ? meta.name : void 0, decorationSetsByExtension = {}, widgetKeysByExtension = {}, recomputedNames = /* @__PURE__ */ new Set();
          return runInDecorationApplyScope(editor2, () => {
            for (let { name, spec } of entries) {
              let forced = forceAll || forceName === name;
              if (shouldRecomputeDecoration(spec, {
                editor: editor2,
                tr: tr2,
                oldState,
                newState
              }, forced))
                if (spec.update === "changedRanges" && tr2.docChanged && !forced) {
                  let result = this.applyChangedRangesRecompute(name, spec, previous, tr2, newState);
                  decorationSetsByExtension[name] = result.set, widgetKeysByExtension[name] = result.widgetKeys, recomputedNames.add(name);
                } else {
                  let { set, widgetKeys } = this.buildFullSet(name, spec, newState);
                  decorationSetsByExtension[name] = set, widgetKeysByExtension[name] = widgetKeys, recomputedNames.add(name);
                }
              else {
                let result = mapDecorations(name, previous, tr2);
                decorationSetsByExtension[name] = result.set, widgetKeysByExtension[name] = result.widgetKeys;
              }
            }
          }), recomputedNames.size === 0 && !tr2.docChanged ? previous : {
            decorationSetsByExtension,
            widgetKeysByExtension,
            mergedDecorationSet: this.mergeAfterApply({
              entries,
              previous,
              tr: tr2,
              decorationSetsByExtension,
              recomputedNames
            }),
            widgetKeys: unionWidgetKeys(widgetKeysByExtension)
          };
        }
      },
      props: { decorations(state) {
        var _DECORATION_MANAGER_P3, _DECORATION_MANAGER_P4;
        return (_DECORATION_MANAGER_P3 = (_DECORATION_MANAGER_P4 = DECORATION_MANAGER_PLUGIN_KEY.getState(state)) === null || _DECORATION_MANAGER_P4 === void 0 ? void 0 : _DECORATION_MANAGER_P4.mergedDecorationSet) !== null && _DECORATION_MANAGER_P3 !== void 0 ? _DECORATION_MANAGER_P3 : DecorationSet.empty;
      } }
    });
  }
  /**
  * Applies changed ranges recomputation to a decoration set, dropping stale decorations and rebuilding only the touched blocks.
  * @param name The name of the decoration extension
  * @param spec The decoration spec
  * @param previous The previous decoration manager state
  * @param tr The transaction to apply
  * @param newState The new editor state
  * @returns The updated decoration set and widget keys
  */
  applyChangedRangesRecompute(name, spec, previous, tr2, newState) {
    let resolution = getRebuildRanges(tr2, newState.doc);
    return resolution.type === "full" ? this.buildFullSet(name, spec, newState) : this.rebuildRanges(name, spec, previous, tr2, newState, resolution.ranges);
  }
  /**
  * Rebuilds decorations for the changed block ranges: maps the previous set
  * forward, then for each range removes stale decorations, calls
  * `createInRange`, and adds the new ones while syncing widget keys.
  * @param name The extension name.
  * @param spec The decoration spec.
  * @param previous The previous decoration manager state.
  * @param tr The transaction to apply.
  * @param newState The new editor state.
  * @param ranges The block ranges to rebuild.
  * @returns The updated decoration set and widget keys.
  */
  rebuildRanges(name, spec, previous, tr2, newState, ranges) {
    var _previous$decorationS, _previous$widgetKeysB;
    let previousSet = (_previous$decorationS = previous.decorationSetsByExtension[name]) !== null && _previous$decorationS !== void 0 ? _previous$decorationS : DecorationSet.empty, widgetKeys = new Set((_previous$widgetKeysB = previous.widgetKeysByExtension[name]) !== null && _previous$widgetKeysB !== void 0 ? _previous$widgetKeysB : []), set = mapDecorationSet(previousSet, tr2.mapping, tr2.doc, widgetKeys), docSize = newState.doc.content.size;
    for (let { from: from2, to } of ranges) {
      let stale = set.find(from2, to).filter((decoration) => rangeOwnsPosition({
        position: decoration.from,
        from: from2,
        to,
        docSize
      }));
      for (let decoration of stale) {
        let key4 = widgetKeyOf(decoration);
        key4 && widgetKeys.delete(key4);
      }
      set = set.remove(stale);
      let { decorations: pmDecorations, widgetKeys: addedKeys } = decorationsToPMDecorations(filterOutOfRangeDecorations({
        decorations: this.runCreate(name, "createInRange", () => spec.createInRange({
          editor: this.editor,
          state: newState,
          view: this.mountedView,
          from: from2,
          to
        })),
        from: from2,
        to,
        docSize,
        extensionName: name,
        warnedExtensions: this.warnedOutOfRangeExtensions
      }), name);
      set = set.add(newState.doc, pmDecorations);
      for (let key4 of addedKeys) widgetKeys.add(key4);
    }
    return {
      set,
      widgetKeys
    };
  }
  /**
  * Builds a full decoration set for the entire document.
  * @param name The name of the decoration extension
  * @param spec The decoration spec
  * @param state The editor state
  * @returns The decoration set and widget keys
  */
  buildFullSet(name, spec, state) {
    let decorations = this.runCreate(name, "create", () => spec.create({
      editor: this.editor,
      state,
      view: this.mountedView
    }));
    return buildDecorationSet(state.doc, decorations, name);
  }
  /**
  * Runs a decoration callback and swallows anything it throws. These run inside
  * `state.apply`, where an uncaught error would abort the whole transaction.
  * @param name The extension name.
  * @param method The callback name, used in the error message.
  * @param create The callback to run.
  * @returns The decorations, or an empty array if the callback threw.
  */
  runCreate(name, method, create) {
    try {
      return create();
    } catch (error) {
      return console.error(`[tiptap error]: Extension "${name}" threw in \`addDecorations().${method}()\`. Its decorations were dropped for this update.`, error), [];
    }
  }
  warnDuplicateWidgetKeys(state) {
    if (!isDev) return;
    if (state.widgetKeys.size === 0) {
      this.warnedWidgetKeys.clear();
      return;
    }
    let duplicateKeys = findDuplicateWidgetKeys(state.mergedDecorationSet), nextWarningKeys = new Set(duplicateKeys.map(({ key: key4 }) => key4));
    for (let { key: key4, extensions } of duplicateKeys) {
      if (this.warnedWidgetKeys.has(key4)) continue;
      let names = Array.from(extensions).map((name) => `"${name}"`).join(", ");
      console.warn(`[tiptap warn]: Duplicate widget decoration key "${key4}" in extension${extensions.size === 1 ? "" : "s"} ${names}. Widget decoration keys must be globally unique, otherwise ProseMirror misplaces the widget DOM. Use a stable, unique key (e.g. \`comment-\${id}\`).`);
    }
    this.warnedWidgetKeys = nextWarningKeys;
  }
  /**
  * Builds the merged DecorationSet during init. Skips the merge for a
  * single extension since its per-extension set is already correct.
  * @param doc The document to build the merged set for.
  * @param decorationSetsByExtension The per-extension decoration sets.
  * @returns The merged decoration set.
  */
  buildMergedSet(doc3, decorationSetsByExtension) {
    let names = Object.keys(decorationSetsByExtension);
    return names.length === 1 ? decorationSetsByExtension[names[0]] : mergeDecorationSets(doc3, decorationSetsByExtension);
  }
  /**
  * Computes the merged DecorationSet after apply. Single extension skips the
  * merge; nothing recomputed maps the previous merged set forward; otherwise
  * the merge is rebuilt from the per-extension sets.
  */
  mergeAfterApply({ entries, previous, tr: tr2, decorationSetsByExtension, recomputedNames }) {
    return entries.length === 1 ? decorationSetsByExtension[entries[0].name] : recomputedNames.size === 0 ? previous.mergedDecorationSet.map(tr2.mapping, tr2.doc) : mergeDecorationSets(tr2.doc, decorationSetsByExtension);
  }
};
function canInsertNode(state, nodeType) {
  let { selection } = state, { $from } = selection;
  if (selection instanceof NodeSelection) {
    let index = $from.index();
    return $from.parent.canReplaceWith(index, index + 1, nodeType);
  }
  let depth = $from.depth;
  for (; depth >= 0; ) {
    let index = $from.index(depth);
    if ($from.node(depth).contentMatchAt(index).matchType(nodeType)) return !0;
    depth -= 1;
  }
  return !1;
}
function createStyleTag(style2, nonce, suffix) {
  let tiptapStyleTag = document.querySelector(`style[data-tiptap-style${suffix ? `-${suffix}` : ""}]`);
  if (tiptapStyleTag !== null) return tiptapStyleTag;
  let styleNode = document.createElement("style");
  return nonce && styleNode.setAttribute("nonce", nonce), styleNode.setAttribute(`data-tiptap-style${suffix ? `-${suffix}` : ""}`, ""), styleNode.innerHTML = style2, document.getElementsByTagName("head")[0].appendChild(styleNode), styleNode;
}
function isNumber(value) {
  return typeof value == "number";
}
function getType(value) {
  return Object.prototype.toString.call(value).slice(8, -1);
}
function isPlainObject(value) {
  return getType(value) !== "Object" ? !1 : value.constructor === Object && Object.getPrototypeOf(value) === Object.prototype;
}
function dedentLine(line, indentSize) {
  return line.replace(/^[ \t]*/, (whitespace2) => {
    let columns = 0;
    for (let character of whitespace2) columns += character === "	" ? 4 - columns % 4 : 1;
    return " ".repeat(Math.max(0, columns - indentSize));
  });
}
function continuesParagraph(line, blockTokens) {
  let source = `text
${line}
`, token = blockTokens(source)[0];
  return (token?.type === "paragraph" || token?.type === "text") && token.raw === source;
}
function parseContinuation(mainContent, nestedContent, lexer) {
  var _lexer$isParagraphCon;
  let lines = nestedContent.split(`
`), isContinuation = (_lexer$isParagraphCon = lexer.isParagraphContinuation) !== null && _lexer$isParagraphCon !== void 0 ? _lexer$isParagraphCon : ((line) => continuesParagraph(line, lexer.blockTokens)), continuationLength = 0;
  for (let line of lines) {
    if (!line.trim() || !isContinuation(line)) break;
    continuationLength += 1;
  }
  return {
    mainContent: [mainContent, ...lines.slice(0, continuationLength).map((line) => line.trimStart())].join(`
`),
    nestedContent: lines.slice(continuationLength).join(`
`)
  };
}
function parseIndentedBlocks(src, config, lexer) {
  let lines = src.split(`
`), items = [], totalRaw = "", i = 0, baseIndentSize = config.baseIndentSize || 2;
  for (; i < lines.length; ) {
    let currentLine = lines[i], itemMatch = currentLine.match(config.itemPattern);
    if (!itemMatch) {
      if (items.length > 0) break;
      if (currentLine.trim() === "") {
        i += 1, totalRaw = `${totalRaw}${currentLine}
`;
        continue;
      } else return;
    }
    let itemData = config.extractItemData(itemMatch), { indentLevel, mainContent } = itemData;
    totalRaw = `${totalRaw}${currentLine}
`;
    let itemContent = [mainContent];
    for (i += 1; i < lines.length; ) {
      var _nextLine$match;
      let nextLine = lines[i];
      if (nextLine.trim() === "") {
        var _nextNonEmpty$match;
        let nextNonEmptyIndex = lines.slice(i + 1).findIndex((l3) => l3.trim() !== "");
        if (nextNonEmptyIndex === -1) break;
        if ((((_nextNonEmpty$match = lines[i + 1 + nextNonEmptyIndex].match(/^(\s*)/)) === null || _nextNonEmpty$match === void 0 || (_nextNonEmpty$match = _nextNonEmpty$match[1]) === null || _nextNonEmpty$match === void 0 ? void 0 : _nextNonEmpty$match.length) || 0) > indentLevel) {
          itemContent.push(nextLine), totalRaw = `${totalRaw}${nextLine}
`, i += 1;
          continue;
        } else break;
      }
      if ((((_nextLine$match = nextLine.match(/^(\s*)/)) === null || _nextLine$match === void 0 || (_nextLine$match = _nextLine$match[1]) === null || _nextLine$match === void 0 ? void 0 : _nextLine$match.length) || 0) > indentLevel)
        itemContent.push(nextLine), totalRaw = `${totalRaw}${nextLine}
`, i += 1;
      else break;
    }
    let nestedTokens, nestedContent = itemContent.slice(1);
    if (nestedContent.length > 0) {
      let continuation = parseContinuation(mainContent, nestedContent.map((nestedLine) => dedentLine(nestedLine, indentLevel + baseIndentSize)).join(`
`), lexer);
      itemData.mainContent = continuation.mainContent;
      let dedentedNested = continuation.nestedContent;
      dedentedNested.trim() && (config.customNestedParser ? nestedTokens = config.customNestedParser(dedentedNested) : nestedTokens = lexer.blockTokens(dedentedNested));
    }
    let token = config.createToken(itemData, nestedTokens);
    items.push(token);
  }
  if (items.length !== 0)
    return {
      items,
      raw: totalRaw.slice(0, src.length)
    };
}
var TAB_STOP = 4;
function columnWidth(text2) {
  let width = 0;
  for (let character of text2) width = character === "	" ? width + TAB_STOP - width % TAB_STOP : width + 1;
  return width;
}
function renderNestedMarkdownContent(node, h3, prefixOrGenerator, ctx, options) {
  if (!node || !Array.isArray(node.content)) return "";
  let prefix2 = typeof prefixOrGenerator == "function" ? prefixOrGenerator(ctx) : prefixOrGenerator, [content, ...children] = node.content, mainContent = h3.renderChildren([content]), output = `${prefix2}${options?.indentMainContent ? mainContent.split(`
`).map((line, index) => index === 0 ? line : h3.indent(line)).join(`
`) : mainContent}`;
  return children && children.length > 0 && children.forEach((child, index) => {
    var _h$renderChild, _h$renderChild2;
    let childContent = (_h$renderChild = (_h$renderChild2 = h3.renderChild) === null || _h$renderChild2 === void 0 ? void 0 : _h$renderChild2.call(h3, child, index + 1)) !== null && _h$renderChild !== void 0 ? _h$renderChild : h3.renderChildren([child]);
    if (childContent != null) {
      let indentLine = (line) => {
        if (!options?.alignNestedToPrefix) return h3.indent(line);
        let configured = h3.indent(""), prefixWidth = columnWidth(prefix2);
        return (columnWidth(configured) >= prefixWidth ? configured : " ".repeat(prefixWidth)) + line;
      }, indentedChild = childContent.split(`
`).map((line) => indentLine(line || "")).join(`
`);
      output += child.type === "paragraph" ? `

${indentedChild}` : `
${indentedChild}`;
    }
  }), output;
}
function mergeDeep(target, source) {
  let output = { ...target };
  return isPlainObject(target) && isPlainObject(source) && Object.keys(source).forEach((key4) => {
    isPlainObject(source[key4]) && isPlainObject(target[key4]) ? output[key4] = mergeDeep(target[key4], source[key4]) : output[key4] = source[key4];
  }), output;
}
function updateMarkViewAttributes(checkMark, editor2, attrs = {}) {
  let { state } = editor2, { doc: doc3, tr: tr2 } = state, thisMark = checkMark;
  doc3.descendants((node, pos) => {
    let from2 = tr2.mapping.map(pos), to = tr2.mapping.map(pos) + node.nodeSize, foundMark = null;
    if (node.marks.forEach((mark) => {
      if (mark !== thisMark) return !1;
      foundMark = mark;
    }), !foundMark) return;
    let needsUpdate = !1;
    if (Object.keys(attrs).forEach((k) => {
      attrs[k] !== foundMark.attrs[k] && (needsUpdate = !0);
    }), needsUpdate) {
      let updatedMark = checkMark.type.create({
        ...checkMark.attrs,
        ...attrs
      });
      tr2.removeMark(from2, to, checkMark.type), tr2.addMark(from2, to, updatedMark);
    }
  }), tr2.docChanged && editor2.view.dispatch(tr2);
}
var InputRule = class {
  constructor(config) {
    var _config$undoable;
    this.find = config.find, this.handler = config.handler, this.undoable = (_config$undoable = config.undoable) !== null && _config$undoable !== void 0 ? _config$undoable : !0;
  }
}, inputRuleMatcherHandler = (text2, find2) => {
  if (isRegExp(find2)) return find2.exec(text2);
  let inputRuleMatch = find2(text2);
  if (!inputRuleMatch) return null;
  let result = [inputRuleMatch.text];
  return result.index = inputRuleMatch.index, result.input = text2, result.data = inputRuleMatch.data, inputRuleMatch.replaceWith && (inputRuleMatch.text.includes(inputRuleMatch.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), result.push(inputRuleMatch.replaceWith)), result;
};
function createRuleTransaction(config) {
  let { editor: editor2, from: from2, to, text: text2, insertText } = config;
  if (!insertText) return {
    inputTransaction: null,
    tr: editor2.view.state.tr
  };
  let inputTransaction = editor2.view.state.tr.insertText(text2, from2, to);
  return {
    inputTransaction,
    tr: EditorState.create({
      doc: inputTransaction.doc,
      selection: inputTransaction.selection,
      storedMarks: inputTransaction.storedMarks
    }).tr
  };
}
function applyRule(config) {
  let { editor: editor2, from: from2, to, text: text2, rule, match, plugin, insertText } = config, { view } = editor2, { inputTransaction, tr: tr2 } = createRuleTransaction({
    editor: editor2,
    from: from2,
    to,
    text: text2,
    insertText
  }), inputEnd = inputTransaction ? from2 + text2.length : to, state = createChainableState({
    state: view.state,
    transaction: tr2
  }), range = {
    from: from2 - (match[0].length - text2.length),
    to: inputEnd
  }, { commands, chain, can } = new CommandManager({
    editor: editor2,
    state
  });
  return rule.handler({
    state,
    range,
    match,
    commands,
    chain,
    can
  }) === null || !tr2.steps.length ? !1 : (inputTransaction && (view.dispatch(inputTransaction), !view.state.doc.eq(inputTransaction.doc)) || (closeHistory(tr2), tr2.setMeta("inputRule", !0), rule.undoable && tr2.setMeta(plugin, {
    transform: tr2,
    from: from2,
    to: inputEnd,
    text: text2
  }), view.dispatch(tr2)), !0);
}
function matchesDocument($from, match, text2) {
  let matchedDocLength = match[0].length - text2.length;
  if (matchedDocLength <= 0) return !0;
  let matchStartOffset = $from.parentOffset - matchedDocLength;
  return matchStartOffset >= 0 && $from.parent.textBetween(matchStartOffset, $from.parentOffset) === match[0].slice(0, matchedDocLength);
}
function run$1(config) {
  var _ref;
  let { editor: editor2, from: from2, to, text: text2, rules, plugin, insertText } = config, { view } = editor2;
  if (view.composing) return !1;
  let $from = view.state.doc.resolve(from2);
  if ($from.parent.type.spec.code || !((_ref = $from.nodeBefore || $from.nodeAfter) === null || _ref === void 0) && _ref.marks.find((mark) => mark.type.spec.code)) return !1;
  let textBefore = getTextContentFromNodes($from) + text2;
  for (let rule of rules) {
    let match = inputRuleMatcherHandler(textBefore, rule.find);
    if (!(!match || !matchesDocument($from, match, text2)) && applyRule({
      editor: editor2,
      from: from2,
      to,
      text: text2,
      rule,
      match,
      plugin,
      insertText
    }))
      return !0;
  }
  return !1;
}
function inputRulesPlugin(props) {
  let { editor: editor2, rules } = props, plugin = new Plugin({
    state: {
      init() {
        return null;
      },
      apply(tr2, prev, state) {
        var _tr$getMeta;
        let stored = tr2.getMeta(plugin);
        if (stored) return stored;
        if (prev && (!((_tr$getMeta = tr2.getMeta("appendedTransaction")) === null || _tr$getMeta === void 0) && _tr$getMeta.getMeta(plugin))) {
          let transform = new Transform(prev.transform.before);
          for (let step of [...prev.transform.steps, ...tr2.steps]) transform.step(step);
          return {
            ...prev,
            transform
          };
        }
        let simulatedInputMeta = tr2.getMeta("applyInputRules");
        return simulatedInputMeta && setTimeout(() => {
          let { text: text2 } = simulatedInputMeta;
          typeof text2 == "string" ? text2 = text2 : text2 = getHTMLFromFragment(Fragment.from(text2), state.schema);
          let { from: from2 } = simulatedInputMeta, to = from2 + text2.length;
          run$1({
            editor: editor2,
            from: from2,
            to,
            text: text2,
            rules,
            plugin
          });
        }), tr2.selectionSet || tr2.docChanged ? null : prev;
      }
    },
    props: {
      handleTextInput(view, from2, to, text2) {
        return run$1({
          editor: editor2,
          from: from2,
          to,
          text: text2,
          rules,
          plugin,
          insertText: !0
        });
      },
      handleDOMEvents: { compositionend: (view) => (setTimeout(() => {
        let { $cursor } = view.state.selection;
        $cursor && run$1({
          editor: editor2,
          from: $cursor.pos,
          to: $cursor.pos,
          text: "",
          rules,
          plugin
        });
      }), !1) },
      handleKeyDown(view, event) {
        if (event.key !== "Enter") return !1;
        let { $cursor } = view.state.selection;
        return $cursor ? run$1({
          editor: editor2,
          from: $cursor.pos,
          to: $cursor.pos,
          text: `
`,
          rules,
          plugin
        }) : !1;
      }
    },
    isInputRules: !0
  });
  return plugin;
}
var Extendable = class {
  constructor(config = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...config
    }, this.name = this.config.name;
  }
  get options() {
    return { ...callOrReturn(getExtensionField(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...callOrReturn(getExtensionField(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(options = {}) {
    let extension = this.extend({
      ...this.config,
      addOptions: () => mergeDeep(this.options, options)
    });
    return extension.name = this.name, extension.parent = this.parent, this.child = null, extension;
  }
  extend(extendedConfig = {}) {
    let extension = new this.constructor({
      ...this.config,
      ...extendedConfig
    });
    return extension.parent = this, this.child = extension, extension.name = "name" in extendedConfig ? extendedConfig.name : extension.parent.name, extension;
  }
}, Mark2 = class Mark3 extends Extendable {
  constructor(..._args) {
    super(..._args), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(config = {}) {
    let resolvedConfig = typeof config == "function" ? config() : config;
    return new Mark3(resolvedConfig);
  }
  static handleExit({ editor: editor2, mark }) {
    let { tr: tr2 } = editor2.state, currentPos = editor2.state.selection.$from;
    if (currentPos.pos === currentPos.end()) {
      let currentMarks = currentPos.marks();
      if (!currentMarks.find((m) => m?.type.name === mark.name)) return !1;
      let removeMark2 = currentMarks.find((m) => m?.type.name === mark.name);
      return removeMark2 && tr2.removeStoredMark(removeMark2), tr2.insertText(" ", currentPos.pos), editor2.view.dispatch(tr2), !0;
    }
    return !1;
  }
  configure(options) {
    return super.configure(options);
  }
  extend(extendedConfig) {
    let resolvedConfig = typeof extendedConfig == "function" ? extendedConfig() : extendedConfig;
    return super.extend(resolvedConfig);
  }
}, PasteRule = class {
  constructor(config) {
    this.find = config.find, this.handler = config.handler;
  }
}, pasteRuleMatcherHandler = (text2, find2, event) => {
  if (isRegExp(find2)) return [...text2.matchAll(find2)];
  let matches2 = find2(text2, event);
  return matches2 ? matches2.map((pasteRuleMatch) => {
    let result = [pasteRuleMatch.text];
    return result.index = pasteRuleMatch.index, result.input = text2, result.data = pasteRuleMatch.data, pasteRuleMatch.replaceWith && (pasteRuleMatch.text.includes(pasteRuleMatch.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), result.push(pasteRuleMatch.replaceWith)), result;
  }) : [];
};
function run(config) {
  let { editor: editor2, state, from: from2, to, rule, pasteEvent, dropEvent } = config, { commands, chain, can } = new CommandManager({
    editor: editor2,
    state
  }), handlers2 = [];
  return state.doc.nodesBetween(from2, to, (node, pos) => {
    var _node$type, _ref, _node$content$size, _node$content;
    if (!((_node$type = node.type) === null || _node$type === void 0 || (_node$type = _node$type.spec) === null || _node$type === void 0) && _node$type.code || !(node.isText || node.isTextblock || node.isInline)) return;
    let contentSize = (_ref = (_node$content$size = (_node$content = node.content) === null || _node$content === void 0 ? void 0 : _node$content.size) !== null && _node$content$size !== void 0 ? _node$content$size : node.nodeSize) !== null && _ref !== void 0 ? _ref : 0, resolvedFrom = Math.max(from2, pos), resolvedTo = Math.min(to, pos + contentSize);
    if (resolvedFrom >= resolvedTo) return;
    let textToMatch = node.isText ? node.text || "" : node.textBetween(resolvedFrom - pos, resolvedTo - pos, void 0, "\uFFFC");
    pasteRuleMatcherHandler(textToMatch, rule.find, pasteEvent).forEach((match) => {
      if (match.index === void 0) return;
      let start2 = resolvedFrom + match.index + 1, end = start2 + match[0].length, range = {
        from: state.tr.mapping.map(start2),
        to: state.tr.mapping.map(end)
      }, handler = rule.handler({
        state,
        range,
        match,
        commands,
        chain,
        can,
        pasteEvent,
        dropEvent
      });
      handlers2.push(handler);
    });
  }), handlers2.every((handler) => handler !== null);
}
var tiptapDragFromOtherEditor = null, createClipboardPasteEvent = (text2) => {
  var _event$clipboardData;
  let event = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
  return (_event$clipboardData = event.clipboardData) === null || _event$clipboardData === void 0 || _event$clipboardData.setData("text/html", text2), event;
};
function pasteRulesPlugin(props) {
  let { editor: editor2, rules } = props, dragSourceElement = null, isPastedFromProseMirror = !1, isDroppedFromProseMirror = !1, pasteEvent = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, dropEvent;
  try {
    dropEvent = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    dropEvent = null;
  }
  let processEvent = ({ state, from: from2, to, rule, pasteEvt }) => {
    let tr2 = state.tr, chainableState = createChainableState({
      state,
      transaction: tr2
    });
    if (!(!run({
      editor: editor2,
      state: chainableState,
      from: Math.max(from2 - 1, 0),
      to: to.b - 1,
      rule,
      pasteEvent: pasteEvt,
      dropEvent
    }) || !tr2.steps.length)) {
      try {
        dropEvent = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        dropEvent = null;
      }
      return pasteEvent = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, tr2;
    }
  };
  return editor2.on("destroy", () => {
    tiptapDragFromOtherEditor === editor2 && (tiptapDragFromOtherEditor = null);
  }), rules.map((rule) => new Plugin({
    view(view) {
      let handleDragstart = (event) => {
        var _view$dom$parentEleme;
        dragSourceElement = !((_view$dom$parentEleme = view.dom.parentElement) === null || _view$dom$parentEleme === void 0) && _view$dom$parentEleme.contains(event.target) ? view.dom.parentElement : null, dragSourceElement && (tiptapDragFromOtherEditor = editor2);
      }, handleDragend = () => {
        tiptapDragFromOtherEditor && (tiptapDragFromOtherEditor = null);
      };
      return window.addEventListener("dragstart", handleDragstart), window.addEventListener("dragend", handleDragend), { destroy() {
        window.removeEventListener("dragstart", handleDragstart), window.removeEventListener("dragend", handleDragend);
      } };
    },
    props: { handleDOMEvents: {
      drop: (view, event) => {
        if (isDroppedFromProseMirror = dragSourceElement === view.dom.parentElement, dropEvent = event, !isDroppedFromProseMirror) {
          let dragFromOtherEditor = tiptapDragFromOtherEditor;
          dragFromOtherEditor?.isEditable && setTimeout(() => {
            if (dragFromOtherEditor.isDestroyed) return;
            let selection = dragFromOtherEditor.state.selection;
            selection && dragFromOtherEditor.commands.deleteRange({
              from: selection.from,
              to: selection.to
            });
          }, 10);
        }
        return !1;
      },
      paste: (_view, event) => {
        var _clipboardData;
        let html = (_clipboardData = event.clipboardData) === null || _clipboardData === void 0 ? void 0 : _clipboardData.getData("text/html");
        return pasteEvent = event, isPastedFromProseMirror = !!html?.includes("data-pm-slice"), !1;
      }
    } },
    appendTransaction: (transactions, oldState, state) => {
      let transaction = transactions[0], isPaste2 = transaction.getMeta("uiEvent") === "paste" && !isPastedFromProseMirror, isDrop = transaction.getMeta("uiEvent") === "drop" && !isDroppedFromProseMirror, simulatedPasteMeta = transaction.getMeta("applyPasteRules"), isSimulatedPaste = !!simulatedPasteMeta;
      if (!isPaste2 && !isDrop && !isSimulatedPaste) return;
      if (isSimulatedPaste) {
        let { text: text2 } = simulatedPasteMeta;
        typeof text2 == "string" ? text2 = text2 : text2 = getHTMLFromFragment(Fragment.from(text2), state.schema);
        let { from: from3 } = simulatedPasteMeta, to2 = from3 + text2.length, pasteEvt = createClipboardPasteEvent(text2);
        return processEvent({
          rule,
          state,
          from: from3,
          to: { b: to2 },
          pasteEvt
        });
      }
      let from2 = oldState.doc.content.findDiffStart(state.doc.content), to = oldState.doc.content.findDiffEnd(state.doc.content);
      if (!(!isNumber(from2) || !to || from2 === to.b))
        return processEvent({
          rule,
          state,
          from: from2,
          to,
          pasteEvt: pasteEvent
        });
    }
  }));
}
var ExtensionManager = class {
  constructor(extensions, editor2) {
    this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = editor2, this.baseExtensions = extensions, this.extensions = resolveExtensions(extensions), this.hasSchemaSpec = editor2.options.schemaSpec !== void 0, this.schema = getSchemaByResolvedExtensions(this.extensions, editor2, editor2.options.schemaSpec), this.setupExtensions();
  }
  /**
  * Get all commands from the extensions.
  * @returns An object with all commands where the key is the command name and the value is the command function
  */
  get commands() {
    return this.extensions.reduce((commands, extension) => {
      let addCommands = getExtensionField(extension, "addCommands", {
        name: extension.name,
        options: extension.options,
        storage: this.editor.extensionStorage[extension.name],
        editor: this.editor,
        type: getSchemaTypeByName(extension.name, this.schema)
      });
      return addCommands ? {
        ...commands,
        ...addCommands()
      } : commands;
    }, {});
  }
  /**
  * Get all registered Prosemirror plugins from the extensions.
  * @returns An array of Prosemirror plugins
  */
  get plugins() {
    let { editor: editor2 } = this, allPlugins = sortExtensions([...this.extensions].reverse()).flatMap((extension) => {
      let context = {
        name: extension.name,
        options: extension.options,
        storage: this.editor.extensionStorage[extension.name],
        editor: editor2,
        type: getSchemaTypeByName(extension.name, this.schema)
      }, plugins = [], addKeyboardShortcuts = getExtensionField(extension, "addKeyboardShortcuts", context), defaultBindings = {};
      if (extension.type === "mark" && getExtensionField(extension, "exitable", context) && (defaultBindings.ArrowRight = () => Mark2.handleExit({
        editor: editor2,
        mark: extension
      })), addKeyboardShortcuts) {
        let bindings = Object.fromEntries(Object.entries(addKeyboardShortcuts()).map(([shortcut, method]) => [shortcut, () => method({ editor: editor2 })]));
        defaultBindings = {
          ...defaultBindings,
          ...bindings
        };
      }
      let keyMapPlugin = keymap(defaultBindings);
      plugins.push(keyMapPlugin);
      let addInputRules = getExtensionField(extension, "addInputRules", context);
      if (isExtensionRulesEnabled(extension, editor2.options.enableInputRules) && addInputRules) {
        let rules = addInputRules();
        if (rules && rules.length) {
          let inputResult = inputRulesPlugin({
            editor: editor2,
            rules
          }), inputPlugins = Array.isArray(inputResult) ? inputResult : [inputResult];
          plugins.push(...inputPlugins);
        }
      }
      let addPasteRules = getExtensionField(extension, "addPasteRules", context);
      if (isExtensionRulesEnabled(extension, editor2.options.enablePasteRules) && addPasteRules) {
        let rules = addPasteRules();
        if (rules && rules.length) {
          let pasteRules = pasteRulesPlugin({
            editor: editor2,
            rules
          });
          plugins.push(...pasteRules);
        }
      }
      let addProseMirrorPlugins = getExtensionField(extension, "addProseMirrorPlugins", context);
      if (addProseMirrorPlugins) {
        let proseMirrorPlugins = addProseMirrorPlugins();
        plugins.push(...proseMirrorPlugins);
      }
      return plugins;
    }), decorationPlugin = this.createDecorationPlugin();
    return decorationPlugin && allPlugins.push(decorationPlugin), allPlugins;
  }
  /**
  * Aggregates decorations from extensions into a single plugin, or returns null
  * if none exist. Destroys the previous manager to avoid orphaned listeners.
  * @returns A ProseMirror plugin or `null`
  * @example
  * const plugin = editor.extensionManager.createDecorationPlugin()
  */
  createDecorationPlugin() {
    var _this$decorationManag;
    let { editor: editor2 } = this;
    (_this$decorationManag = this.decorationManager) === null || _this$decorationManag === void 0 || _this$decorationManag.destroy();
    let entries = [];
    return this.extensions.forEach((extension) => {
      let addDecorations = getExtensionField(extension, "addDecorations", {
        name: extension.name,
        options: extension.options,
        storage: this.editor.extensionStorage[extension.name],
        editor: editor2,
        type: getSchemaTypeByName(extension.name, this.schema)
      });
      addDecorations && entries.push({
        name: extension.name,
        addDecorations
      });
    }), this.decorationManager = new DecorationManager({
      editor: editor2,
      entries
    }), this.decorationManager.plugin;
  }
  /**
  * Get all attributes from the extensions.
  * @returns An array of attributes
  */
  get attributes() {
    let attributes = getAttributesFromExtensions(this.extensions);
    return this.hasSchemaSpec ? getSchemaAttributes(attributes, this.schema) : attributes;
  }
  /**
  * Get all node views from the extensions.
  * @returns An object with all node views where the key is the node name and the value is the node view function
  */
  get nodeViews() {
    let { editor: editor2 } = this, { nodeExtensions } = splitExtensions(this.extensions);
    return Object.fromEntries(nodeExtensions.filter((extension) => !!getExtensionField(extension, "addNodeView")).map((extension) => {
      let extensionAttributes = this.attributes.filter((attribute) => attribute.type === extension.name), addNodeView = getExtensionField(extension, "addNodeView", {
        name: extension.name,
        options: extension.options,
        storage: this.editor.extensionStorage[extension.name],
        editor: editor2,
        type: getNodeType(extension.name, this.schema)
      });
      if (!addNodeView) return [];
      let nodeViewResult = addNodeView();
      if (!nodeViewResult) return [];
      let nodeview = (node, view, getPos, decorations, innerDecorations) => {
        let HTMLAttributes = getRenderedAttributes(node, extensionAttributes);
        return nodeViewResult({
          node,
          view,
          getPos,
          decorations,
          innerDecorations,
          editor: editor2,
          extension,
          HTMLAttributes
        });
      };
      return [extension.name, nodeview];
    }));
  }
  /**
  * Get the composed dispatchTransaction function from all extensions.
  * @param baseDispatch The base dispatch function (e.g. from the editor or user props)
  * @returns A composed dispatch function
  */
  dispatchTransaction(baseDispatch) {
    let { editor: editor2 } = this;
    return sortExtensions([...this.extensions].reverse()).reduceRight((next, extension) => {
      let context = {
        name: extension.name,
        options: extension.options,
        storage: this.editor.extensionStorage[extension.name],
        editor: editor2,
        type: getSchemaTypeByName(extension.name, this.schema)
      }, dispatchTransaction = getExtensionField(extension, "dispatchTransaction", context);
      return dispatchTransaction ? (transaction) => {
        dispatchTransaction.call(context, {
          transaction,
          next
        });
      } : next;
    }, baseDispatch);
  }
  /**
  * Get the composed transformPastedHTML function from all extensions.
  * @param baseTransform The base transform function (e.g. from the editor props)
  * @returns A composed transform function that chains all extension transforms
  */
  transformPastedHTML(baseTransform) {
    let { editor: editor2 } = this;
    return sortExtensions([...this.extensions]).reduce((transform, extension) => {
      let context = {
        name: extension.name,
        options: extension.options,
        storage: this.editor.extensionStorage[extension.name],
        editor: editor2,
        type: getSchemaTypeByName(extension.name, this.schema)
      }, extensionTransform = getExtensionField(extension, "transformPastedHTML", context);
      return extensionTransform ? (html, view) => {
        let transformedHtml = transform(html, view);
        return extensionTransform.call(context, transformedHtml);
      } : transform;
    }, baseTransform || ((html) => html));
  }
  get markViews() {
    let { editor: editor2 } = this, { markExtensions } = splitExtensions(this.extensions);
    return Object.fromEntries(markExtensions.filter((extension) => !!getExtensionField(extension, "addMarkView")).map((extension) => {
      let extensionAttributes = this.attributes.filter((attribute) => attribute.type === extension.name), addMarkView = getExtensionField(extension, "addMarkView", {
        name: extension.name,
        options: extension.options,
        storage: this.editor.extensionStorage[extension.name],
        editor: editor2,
        type: getMarkType(extension.name, this.schema)
      });
      if (!addMarkView) return [];
      let markView = (mark, view, inline2) => {
        let HTMLAttributes = getRenderedAttributes(mark, extensionAttributes);
        return addMarkView()({
          mark,
          view,
          inline: inline2,
          editor: editor2,
          extension,
          HTMLAttributes,
          updateAttributes: (attrs) => {
            updateMarkViewAttributes(mark, editor2, attrs);
          }
        });
      };
      return [extension.name, markView];
    }));
  }
  /**
  * Destroy the extension manager and clean up all extension references
  * to prevent memory leaks through parent/child extension chains.
  *
  * Walks each extension's full parent chain and nulls every forward
  * `parent.child → current` link where the parent still points to the
  * current node. This breaks the retention path from module-scope
  * singleton roots through deep extend() chains.
  *
  * Only ancestor `.child` links matching the current chain are cleared.
  * The `.parent` pointer on ancestors is never touched — extensions
  * may be shared across live editors, so their own backward references
  * and non-matching forward links must remain intact.
  */
  destroy() {
    var _this$decorationManag2;
    (_this$decorationManag2 = this.decorationManager) === null || _this$decorationManag2 === void 0 || _this$decorationManag2.destroy(), this.extensions.forEach((extension) => {
      let current = extension;
      for (; current.parent; ) {
        let parent = current.parent;
        parent.child === current && (parent.child = null), current = parent;
      }
    }), this.extensions = [], this.baseExtensions = [], this.decorationManager = null, this.schema = null, this.editor = null;
  }
  /**
  * Go through all extensions, create extension storages & setup marks
  * & bind editor event listener.
  */
  setupExtensions() {
    let extensions = this.extensions;
    this.editor.extensionStorage = Object.fromEntries(extensions.map((extension) => [extension.name, extension.storage])), extensions.forEach((extension) => {
      let context = {
        name: extension.name,
        options: extension.options,
        storage: this.editor.extensionStorage[extension.name],
        editor: this.editor,
        type: getSchemaTypeByName(extension.name, this.schema)
      };
      if (extension.type === "mark") {
        var _callOrReturn, _callOrReturn2;
        (!((_callOrReturn = callOrReturn(getExtensionField(extension, "keepOnSplit", context))) !== null && _callOrReturn !== void 0) || _callOrReturn) && this.splittableMarks.push(extension.name), !((_callOrReturn2 = callOrReturn(getExtensionField(extension, "clearable", context))) !== null && _callOrReturn2 !== void 0) || _callOrReturn2 || this.nonClearableMarks.push(extension.name);
      }
      let onBeforeCreate = getExtensionField(extension, "onBeforeCreate", context), onCreate = getExtensionField(extension, "onCreate", context), onUpdate = getExtensionField(extension, "onUpdate", context), onSelectionUpdate = getExtensionField(extension, "onSelectionUpdate", context), onTransaction = getExtensionField(extension, "onTransaction", context), onFocus = getExtensionField(extension, "onFocus", context), onBlur = getExtensionField(extension, "onBlur", context), onDestroy = getExtensionField(extension, "onDestroy", context);
      onBeforeCreate && this.editor.on("beforeCreate", onBeforeCreate), onCreate && this.editor.on("create", onCreate), onUpdate && this.editor.on("update", onUpdate), onSelectionUpdate && this.editor.on("selectionUpdate", onSelectionUpdate), onTransaction && this.editor.on("transaction", onTransaction), onFocus && this.editor.on("focus", onFocus), onBlur && this.editor.on("blur", onBlur), onDestroy && this.editor.on("destroy", onDestroy);
    });
  }
};
ExtensionManager.resolve = resolveExtensions;
ExtensionManager.sort = sortExtensions;
ExtensionManager.flatten = flattenExtensions;
var Extension = class Extension2 extends Extendable {
  constructor(..._args) {
    super(..._args), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(config = {}) {
    let resolvedConfig = typeof config == "function" ? config() : config;
    return new Extension2(resolvedConfig);
  }
  configure(options) {
    return super.configure(options);
  }
  extend(extendedConfig) {
    let resolvedConfig = typeof extendedConfig == "function" ? extendedConfig() : extendedConfig;
    return super.extend(resolvedConfig);
  }
}, ClipboardTextSerializer = Extension.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        let { editor: editor2 } = this, { state, schema } = editor2, { doc: doc3, selection } = state, textSerializers = getTextSerializersFromSchema(schema), { blockSeparator } = this.options, options = {
          ...blockSeparator !== void 0 ? { blockSeparator } : {},
          textSerializers
        };
        return [...selection.ranges].sort((a, b) => a.$from.pos - b.$from.pos).map(({ $from, $to }) => getTextBetween(doc3, {
          from: $from.pos,
          to: $to.pos
        }, options)).join(blockSeparator ?? `

`);
      } }
    })];
  }
}), Commands = Extension.create({
  name: "commands",
  addCommands() {
    return { ...commands_exports };
  }
}), Delete = Extension.create({
  name: "delete",
  onUpdate({ transaction, appendedTransactions }) {
    var _this$editor$options$4, _this$editor$options$5;
    let callback = () => {
      var _this$editor$options$, _this$editor$options$2, _this$editor$options$3;
      if ((_this$editor$options$ = (_this$editor$options$2 = this.editor.options.coreExtensionOptions) === null || _this$editor$options$2 === void 0 || (_this$editor$options$2 = _this$editor$options$2.delete) === null || _this$editor$options$2 === void 0 || (_this$editor$options$3 = _this$editor$options$2.filterTransaction) === null || _this$editor$options$3 === void 0 ? void 0 : _this$editor$options$3.call(_this$editor$options$2, transaction)) !== null && _this$editor$options$ !== void 0 ? _this$editor$options$ : transaction.getMeta("y-sync$")) return;
      let nextTransaction = combineTransactionSteps(transaction.before, [transaction, ...appendedTransactions]);
      getChangedRanges(nextTransaction).forEach((change) => {
        nextTransaction.mapping.mapResult(change.oldRange.from).deletedAfter && nextTransaction.mapping.mapResult(change.oldRange.to).deletedBefore && nextTransaction.before.nodesBetween(change.oldRange.from, change.oldRange.to, (node, from2) => {
          let to = from2 + node.nodeSize - 2, isFullyWithinRange = change.oldRange.from <= from2 && to <= change.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node,
            from: from2,
            to,
            newFrom: nextTransaction.mapping.map(from2),
            newTo: nextTransaction.mapping.map(to),
            deletedRange: change.oldRange,
            newRange: change.newRange,
            partial: !isFullyWithinRange,
            editor: this.editor,
            transaction,
            combinedTransform: nextTransaction
          });
        });
      });
      let mapping = nextTransaction.mapping;
      nextTransaction.steps.forEach((step, index) => {
        if (step instanceof RemoveMarkStep) {
          var _nextTransaction$doc$, _nextTransaction$doc$2;
          let newStart = mapping.slice(index).map(step.from, -1), newEnd = mapping.slice(index).map(step.to), oldStart = mapping.invert().map(newStart, -1), oldEnd = mapping.invert().map(newEnd), foundBeforeMark = newStart > 0 ? (_nextTransaction$doc$ = nextTransaction.doc.nodeAt(newStart - 1)) === null || _nextTransaction$doc$ === void 0 ? void 0 : _nextTransaction$doc$.marks.some((mark) => mark.eq(step.mark)) : !1, foundAfterMark = (_nextTransaction$doc$2 = nextTransaction.doc.nodeAt(newEnd)) === null || _nextTransaction$doc$2 === void 0 ? void 0 : _nextTransaction$doc$2.marks.some((mark) => mark.eq(step.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: step.mark,
            from: step.from,
            to: step.to,
            deletedRange: {
              from: oldStart,
              to: oldEnd
            },
            newRange: {
              from: newStart,
              to: newEnd
            },
            partial: !!(foundAfterMark || foundBeforeMark),
            editor: this.editor,
            transaction,
            combinedTransform: nextTransaction
          });
        }
      });
    };
    !((_this$editor$options$4 = (_this$editor$options$5 = this.editor.options.coreExtensionOptions) === null || _this$editor$options$5 === void 0 || (_this$editor$options$5 = _this$editor$options$5.delete) === null || _this$editor$options$5 === void 0 ? void 0 : _this$editor$options$5.async) !== null && _this$editor$options$4 !== void 0) || _this$editor$options$4 ? setTimeout(callback, 0) : callback();
  }
}), Drop = Extension.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("tiptapDrop"),
      props: { handleDrop: (_, e, slice2, moved) => {
        this.editor.emit("drop", {
          editor: this.editor,
          event: e,
          slice: slice2,
          moved
        });
      } }
    })];
  }
}), Editable = Extension.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
}), focusEventsPluginKey = new PluginKey("focusEvents"), FocusEvents = Extension.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    let { editor: editor2 } = this;
    return [new Plugin({
      key: focusEventsPluginKey,
      props: { handleDOMEvents: {
        focus: (view, event) => {
          editor2.isFocused = !0;
          let transaction = editor2.state.tr.setMeta("focus", { event }).setMeta("addToHistory", !1);
          return view.dispatch(transaction), !1;
        },
        blur: (view, event) => {
          editor2.isFocused = !1;
          let transaction = editor2.state.tr.setMeta("blur", { event }).setMeta("addToHistory", !1);
          return view.dispatch(transaction), !1;
        }
      } }
    })];
  }
});
function isWholeDocumentSelected(state) {
  let { empty: empty2, from: from2, to } = state.selection;
  return empty2 ? !1 : from2 === Selection.atStart(state.doc).from && to === Selection.atEnd(state.doc).to;
}
var Keymap = Extension.create({
  name: "keymap",
  addKeyboardShortcuts() {
    let handleBackspace3 = () => this.editor.commands.first(({ commands }) => [
      () => commands.undoInputRule(),
      () => commands.command(({ tr: tr2 }) => {
        let { selection, doc: doc3 } = tr2, { empty: empty2, $anchor } = selection, { pos, parent } = $anchor, $parentPos = $anchor.parent.isTextblock && pos > 0 ? tr2.doc.resolve(pos - 1) : $anchor, parentIsIsolating = $parentPos.parent.type.spec.isolating, parentPos = $anchor.pos - $anchor.parentOffset, isAtStart = parentIsIsolating && $parentPos.parent.childCount === 1 ? parentPos === $anchor.pos : Selection.atStart(doc3).from === pos;
        return !empty2 || !parent.type.isTextblock || parent.textContent.length || !isAtStart || isAtStart && $anchor.parent.type.name === "paragraph" ? !1 : commands.clearNodes();
      }),
      () => commands.deleteSelection(),
      () => commands.joinBackward(),
      () => commands.selectNodeBackward()
    ]), handleDelete2 = () => this.editor.commands.first(({ commands }) => [
      () => commands.deleteSelection(),
      () => commands.deleteCurrentNode(),
      () => commands.joinForward(),
      () => commands.selectNodeForward()
    ]), baseKeymap = {
      Enter: () => this.editor.commands.first(({ commands }) => [
        () => commands.newlineInCode(),
        () => commands.createParagraphNear(),
        () => commands.liftEmptyBlock(),
        () => commands.splitBlock()
      ]),
      "Mod-Enter": () => this.editor.commands.exitCode(),
      Backspace: handleBackspace3,
      "Mod-Backspace": handleBackspace3,
      "Shift-Backspace": handleBackspace3,
      Delete: handleDelete2,
      "Mod-Delete": handleDelete2,
      "Mod-a": () => this.editor.commands.selectAll()
    }, pcKeymap = { ...baseKeymap }, macKeymap = {
      ...baseKeymap,
      "Ctrl-h": handleBackspace3,
      "Alt-Backspace": handleBackspace3,
      "Ctrl-d": handleDelete2,
      "Ctrl-Alt-Backspace": handleDelete2,
      "Alt-Delete": handleDelete2,
      "Alt-d": handleDelete2,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    return isiOS() || isMacOS() ? macKeymap : pcKeymap;
  },
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("clearDocument"),
      appendTransaction: (transactions, oldState, newState) => {
        if (transactions.some((tr3) => tr3.getMeta("composition"))) return;
        let docChanges = transactions.some((transaction) => transaction.docChanged) && !oldState.doc.eq(newState.doc), ignoreTr = transactions.some((transaction) => transaction.getMeta("preventClearDocument"));
        if (!docChanges || ignoreTr || !isWholeDocumentSelected(oldState) || !isNodeEmpty(newState.doc)) return;
        let tr2 = newState.tr, state = createChainableState({
          state: newState,
          transaction: tr2
        }), { commands } = new CommandManager({
          editor: this.editor,
          state
        });
        if (commands.clearNodes(), !(!tr2.steps.length && !newState.storedMarks))
          return tr2.setStoredMarks(null);
      }
    })];
  }
}), Paste = Extension.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("tiptapPaste"),
      props: { handlePaste: (_view, e, slice2) => {
        this.editor.emit("paste", {
          editor: this.editor,
          event: e,
          slice: slice2
        });
      } }
    })];
  }
}), Tabindex = Extension.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("tabindex"),
      props: { attributes: () => {
        var _this$options$value;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (_this$options$value = this.options.value) !== null && _this$options$value !== void 0 ? _this$options$value : "0" };
      } }
    })];
  }
}), TextDirection = Extension.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    let { nodeExtensions } = splitExtensions(this.extensions);
    return [{
      types: nodeExtensions.filter((extension) => extension.name !== "text").map((extension) => extension.name),
      attributes: { dir: {
        default: this.options.direction,
        parseHTML: (element) => {
          let dir = element.getAttribute("dir");
          return dir && (dir === "ltr" || dir === "rtl" || dir === "auto") ? dir : this.options.direction;
        },
        renderHTML: (attributes) => attributes.dir ? { dir: attributes.dir } : {}
      } }
    }];
  },
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("textDirection"),
      props: { attributes: () => {
        let direction = this.options.direction;
        return direction ? { dir: direction } : {};
      } }
    })];
  }
});
var hasChecked = !1;
function warnOnDuplicatedProseMirrorModel(schema) {
  if (hasChecked) return;
  hasChecked = !0;
  let content;
  try {
    let step = ReplaceStep.fromJSON(schema, {
      from: 0,
      to: 0
    });
    if (!isProseMirrorReplaceStep(step)) return;
    content = step.slice.content;
  } catch {
    return;
  }
  content instanceof Fragment || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.");
}
var NodePos = class NodePos2 {
  get name() {
    return this.node.type.name;
  }
  constructor(pos, editor2, isBlock = !1, node = null) {
    this.currentNode = null, this.actualDepth = null, this.isBlock = isBlock, this.resolvedPos = pos, this.editor = editor2, this.currentNode = node;
  }
  get node() {
    return this.currentNode || this.resolvedPos.node();
  }
  get element() {
    return this.editor.view.domAtPos(this.pos).node;
  }
  get depth() {
    var _this$actualDepth;
    return (_this$actualDepth = this.actualDepth) !== null && _this$actualDepth !== void 0 ? _this$actualDepth : this.resolvedPos.depth;
  }
  get pos() {
    return this.resolvedPos.pos;
  }
  get content() {
    return this.node.content;
  }
  set content(content) {
    let from2 = this.from, to = this.to;
    if (this.isBlock) {
      if (this.content.size === 0) {
        console.error(`You can\u2019t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        return;
      }
      from2 = this.from + 1, to = this.to - 1;
    }
    this.editor.commands.insertContentAt({
      from: from2,
      to
    }, content);
  }
  get attributes() {
    return this.node.attrs;
  }
  get textContent() {
    return this.node.textContent;
  }
  get size() {
    return this.node.nodeSize;
  }
  get from() {
    return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
  }
  get range() {
    return {
      from: this.from,
      to: this.to
    };
  }
  get to() {
    return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + (this.node.isText ? 0 : 1);
  }
  get parent() {
    if (this.depth === 0) return null;
    let parentPos = this.resolvedPos.start(this.resolvedPos.depth - 1), $pos = this.resolvedPos.doc.resolve(parentPos);
    return new NodePos2($pos, this.editor);
  }
  get before() {
    let $pos = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
    return $pos.depth !== this.depth && ($pos = this.resolvedPos.doc.resolve(this.from - 3)), new NodePos2($pos, this.editor);
  }
  get after() {
    let $pos = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
    return $pos.depth !== this.depth && ($pos = this.resolvedPos.doc.resolve(this.to + 3)), new NodePos2($pos, this.editor);
  }
  get children() {
    let children = [];
    return this.node.content.forEach((node, offset) => {
      let isBlock = node.isBlock && !node.isTextblock, isNonTextAtom = node.isAtom && !node.isText, isInline2 = node.isInline, targetPos = this.pos + offset + (isNonTextAtom ? 0 : 1);
      if (targetPos < 0 || targetPos > this.resolvedPos.doc.nodeSize - 2) return;
      let $pos = this.resolvedPos.doc.resolve(targetPos);
      if (!isBlock && !isInline2 && $pos.depth <= this.depth) return;
      let childNodePos = new NodePos2($pos, this.editor, isBlock, isBlock || isInline2 ? node : null);
      isBlock && (childNodePos.actualDepth = this.depth + 1), children.push(childNodePos);
    }), children;
  }
  get firstChild() {
    return this.children[0] || null;
  }
  get lastChild() {
    let children = this.children;
    return children[children.length - 1] || null;
  }
  closest(selector, attributes = {}) {
    let node = null, currentNode = this.parent;
    for (; currentNode && !node; ) {
      if (currentNode.node.type.name === selector)
        if (Object.keys(attributes).length > 0) {
          let nodeAttributes = currentNode.node.attrs, attrKeys = Object.keys(attributes);
          for (let index = 0; index < attrKeys.length; index += 1) {
            let key4 = attrKeys[index];
            if (nodeAttributes[key4] !== attributes[key4]) break;
          }
        } else node = currentNode;
      currentNode = currentNode.parent;
    }
    return node;
  }
  querySelector(selector, attributes = {}) {
    return this.querySelectorAll(selector, attributes, !0)[0] || null;
  }
  querySelectorAll(selector, attributes = {}, firstItemOnly = !1) {
    let nodes = [];
    if (!this.children || this.children.length === 0) return nodes;
    let attrKeys = Object.keys(attributes);
    return this.children.forEach((childPos) => {
      firstItemOnly && nodes.length > 0 || (childPos.node.type.name === selector && attrKeys.every((key4) => attributes[key4] === childPos.node.attrs[key4]) && nodes.push(childPos), !(firstItemOnly && nodes.length > 0) && (nodes = nodes.concat(childPos.querySelectorAll(selector, attributes, firstItemOnly))));
    }), nodes;
  }
  setAttribute(attributes) {
    let { tr: tr2 } = this.editor.state;
    tr2.setNodeMarkup(this.from, void 0, {
      ...this.node.attrs,
      ...attributes
    }), this.editor.view.dispatch(tr2);
  }
}, style = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}`, Editor = class extends EventEmitter {
  constructor(options = {}) {
    super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.destroyed = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.hasWarnedStaleDecorationRead = !1, this.options = {
      element: typeof document < "u" ? document.createElement("div") : null,
      content: "",
      injectCSS: !0,
      injectNonce: void 0,
      extensions: [],
      autofocus: !1,
      editable: !0,
      textDirection: void 0,
      editorProps: {},
      parseOptions: {},
      coreExtensionOptions: {},
      enableInputRules: !0,
      enablePasteRules: !0,
      enableCoreExtensions: !0,
      enableContentCheck: !1,
      emitContentError: !1,
      onBeforeCreate: () => null,
      onCreate: () => null,
      onMount: () => null,
      onUnmount: () => null,
      onUpdate: () => null,
      onSelectionUpdate: () => null,
      onTransaction: () => null,
      onFocus: () => null,
      onBlur: () => null,
      onDestroy: () => null,
      onContentError: ({ error }) => {
        throw error;
      },
      onPaste: () => null,
      onDrop: () => null,
      onDelete: () => null,
      enableExtensionDispatchTransaction: !0
    }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.utils = {
      getUpdatedPosition,
      createMappablePosition
    }, this.setOptions(options), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event, slice: slice2, moved }) => this.options.onDrop(event, slice2, moved)), this.on("paste", ({ event, slice: slice2 }) => this.options.onPaste(event, slice2)), this.on("delete", this.options.onDelete);
    let initialDoc = this.createDoc();
    if (!this.editorState) {
      let selection = resolveFocusPosition(initialDoc, this.options.autofocus);
      this.editorState = EditorState.create({
        doc: initialDoc,
        schema: this.schema,
        selection: selection || void 0
      });
    }
    warnOnDuplicatedProseMirrorModel(this.schema), this.options.element && this.mount(this.options.element);
  }
  /**
  * Attach the editor to the DOM, creating a new editor view.
  */
  mount(el2) {
    if (typeof document > "u") throw new Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
    this.createView(el2), this.emit("mount", { editor: this }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
      this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = !0);
    }, 0);
  }
  /**
  * Remove the editor from the DOM, but still allow remounting at a different point in time
  */
  unmount() {
    if (this.editorView) {
      this.editorState = this.editorView.state;
      let dom = this.editorView.dom;
      dom?.editor && delete dom.editor, this.editorView.destroy();
    }
    if (this.editorView = null, this.isInitialized = !1, this.css && !document.querySelectorAll(`.${this.className}`).length) try {
      typeof this.css.remove == "function" ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css);
    } catch (error) {
      console.warn("Failed to remove CSS element:", error);
    }
    this.css = null, this.emit("unmount", { editor: this });
  }
  /**
  * Returns the editor storage.
  */
  get storage() {
    return this.extensionStorage;
  }
  /**
  * An object of all registered commands.
  */
  get commands() {
    return this.commandManager.commands;
  }
  /**
  * Create a command chain to call multiple commands at once.
  */
  chain() {
    return this.commandManager ? this.commandManager.chain() : CommandManager.createFakeChain();
  }
  /**
  * Check if a command or a command chain can be executed. Without executing it.
  */
  can() {
    return this.commandManager ? this.commandManager.can() : CommandManager.createFallbackCan();
  }
  /**
  * Inject CSS styles.
  */
  injectCSS() {
    this.options.injectCSS && typeof document < "u" && (this.css = createStyleTag(style, this.options.injectNonce));
  }
  /**
  * Update editor options.
  *
  * @param options A list of options
  */
  setOptions(options = {}) {
    this.options = {
      ...this.options,
      ...options
    }, !(!this.editorView || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps({
      ...this.options.editorProps,
      attributes: this.getEditorViewAttributes()
    }), this.view.updateState(this.state));
  }
  /**
  * Update editable state of the editor.
  */
  setEditable(editable, emitUpdate = !0) {
    this.setOptions({ editable }), emitUpdate && this.emit("update", {
      editor: this,
      transaction: this.state.tr,
      appendedTransactions: []
    });
  }
  /**
  * Returns whether the editor is editable.
  */
  get isEditable() {
    return this.options.editable && this.view && this.view.editable;
  }
  /**
  * Returns the editor view.
  */
  get view() {
    return this.editorView ? this.editorView : new Proxy({
      state: this.editorState,
      updateState: (state) => {
        this.editorState = state;
      },
      dispatch: (tr2) => {
        this.dispatchTransaction(tr2);
      },
      composing: !1,
      dragging: null,
      editable: !0,
      isDestroyed: !1
    }, { get: (obj, key4) => {
      if (this.editorView) return this.editorView[key4];
      if (key4 === "state") return this.editorState;
      if (key4 in obj) return Reflect.get(obj, key4);
      throw new Error(`[tiptap error]: The editor view is not available. Cannot access view['${key4}']. The editor may not be mounted yet.`);
    } });
  }
  /**
  * Returns the editor state.
  */
  get state() {
    return isDev && !this.hasWarnedStaleDecorationRead && isInDecorationApplyScope(this) && (this.hasWarnedStaleDecorationRead = !0, console.warn("[tiptap warn]: `editor.state` was read while decoration `create()` was running. It returns the pre-transaction document. Use the `state` argument passed to `create()` instead. Helpers like `editor.isActive()` read `editor.state` too, so pass `state` to their standalone versions instead of calling them on the editor.")), this.editorView && (this.editorState = this.view.state), this.editorState;
  }
  /**
  * Register a ProseMirror plugin.
  *
  * @param plugin A ProseMirror plugin
  * @param handlePlugins Control how to merge the plugin into the existing plugins.
  * @returns The new editor state
  */
  registerPlugin(plugin, handlePlugins) {
    let plugins = isFunction(handlePlugins) ? handlePlugins(plugin, [...this.state.plugins]) : [...this.state.plugins, plugin], state = this.state.reconfigure({ plugins });
    return this.view.updateState(state), state;
  }
  /**
  * Unregister a ProseMirror plugin.
  *
  * @param nameOrPluginKeyToRemove The plugins name
  * @returns The new editor state or undefined if the editor is destroyed
  */
  unregisterPlugin(nameOrPluginKeyToRemove) {
    if (this.isDestroyed) return;
    let prevPlugins = this.state.plugins, plugins = prevPlugins;
    if ([].concat(nameOrPluginKeyToRemove).forEach((nameOrPluginKey) => {
      let name = typeof nameOrPluginKey == "string" ? `${nameOrPluginKey}$` : nameOrPluginKey.key;
      plugins = plugins.filter((plugin) => !plugin.key.startsWith(name));
    }), prevPlugins.length === plugins.length) return;
    let state = this.state.reconfigure({ plugins });
    return this.view.updateState(state), state;
  }
  /**
  * Creates an extension manager.
  */
  createExtensionManager() {
    var _this$options$coreExt, _this$options$coreExt2;
    let allExtensions = [...this.options.enableCoreExtensions ? [
      Editable,
      ClipboardTextSerializer.configure({ blockSeparator: (_this$options$coreExt = this.options.coreExtensionOptions) === null || _this$options$coreExt === void 0 || (_this$options$coreExt = _this$options$coreExt.clipboardTextSerializer) === null || _this$options$coreExt === void 0 ? void 0 : _this$options$coreExt.blockSeparator }),
      Commands,
      FocusEvents,
      Keymap,
      Tabindex.configure({ value: (_this$options$coreExt2 = this.options.coreExtensionOptions) === null || _this$options$coreExt2 === void 0 || (_this$options$coreExt2 = _this$options$coreExt2.tabindex) === null || _this$options$coreExt2 === void 0 ? void 0 : _this$options$coreExt2.value }),
      Drop,
      Paste,
      Delete,
      TextDirection.configure({ direction: this.options.textDirection })
    ].filter((ext) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[ext.name] !== !1 : !0) : [], ...this.options.extensions].filter((extension) => [
      "extension",
      "node",
      "mark"
    ].includes(extension?.type));
    this.extensionManager = new ExtensionManager(allExtensions, this);
  }
  /**
  * Creates an command manager.
  */
  createCommandManager() {
    this.commandManager = new CommandManager({ editor: this });
  }
  /**
  * Creates a ProseMirror schema.
  */
  createSchema() {
    this.schema = this.extensionManager.schema;
  }
  /**
  * Creates the initial document.
  */
  createDoc() {
    let doc3;
    try {
      doc3 = createDocument(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
    } catch (e) {
      if (!(e instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e.message)) throw e;
      let fallbackDoc = createDocument(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 });
      return this.editorState = EditorState.create({
        doc: fallbackDoc,
        schema: this.schema,
        selection: resolveFocusPosition(fallbackDoc, this.options.autofocus) || void 0
      }), this.emit("contentError", {
        editor: this,
        error: e,
        disableCollaboration: () => {
          "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter((extension) => extension.name !== "collaboration"), this.createExtensionManager();
        }
      }), this.editorState.doc;
    }
    return doc3;
  }
  /**
  * Returns the attributes for the editor element.
  * Merges the default `role="textbox"` with the attributes from `editorProps`,
  * so the role is kept no matter when the props are applied.
  */
  getEditorViewAttributes() {
    var _this$options$editorP;
    let attributes = (_this$options$editorP = this.options.editorProps) === null || _this$options$editorP === void 0 ? void 0 : _this$options$editorP.attributes;
    return isFunction(attributes) ? (state) => ({
      role: "textbox",
      ...attributes(state)
    }) : {
      role: "textbox",
      ...attributes
    };
  }
  /**
  * Creates a ProseMirror view.
  */
  createView(element) {
    let { editorProps, enableExtensionDispatchTransaction } = this.options, baseDispatch = editorProps.dispatchTransaction || this.dispatchTransaction.bind(this), dispatch = enableExtensionDispatchTransaction ? this.extensionManager.dispatchTransaction(baseDispatch) : baseDispatch, baseTransformPastedHTML = editorProps.transformPastedHTML, transformPastedHTML = this.extensionManager.transformPastedHTML(baseTransformPastedHTML);
    this.editorView = new EditorView(element, {
      ...editorProps,
      attributes: this.getEditorViewAttributes(),
      dispatchTransaction: dispatch,
      transformPastedHTML,
      state: this.editorState,
      markViews: this.extensionManager.markViews,
      nodeViews: this.extensionManager.nodeViews
    });
    let newState = this.state.reconfigure({ plugins: this.extensionManager.plugins });
    this.view.updateState(newState), this.prependClass(), this.injectCSS();
    let dom = this.view.dom;
    dom.editor = this;
  }
  /**
  * Creates all node and mark views.
  */
  createNodeViews() {
    this.view.isDestroyed || this.view.setProps({
      markViews: this.extensionManager.markViews,
      nodeViews: this.extensionManager.nodeViews
    });
  }
  /**
  * Prepend class name to element.
  */
  prependClass() {
    this.view.dom.className = `${this.className} ${this.view.dom.className}`;
  }
  captureTransaction(fn2) {
    this.isCapturingTransaction = !0, fn2(), this.isCapturingTransaction = !1;
    let tr2 = this.capturedTransaction;
    return this.capturedTransaction = null, tr2;
  }
  /**
  * The callback over which to send transactions (state updates) produced by the view.
  *
  * @param transaction An editor state transaction
  */
  dispatchTransaction(transaction) {
    if (this.view.isDestroyed) return;
    if (this.isCapturingTransaction) {
      if (!this.capturedTransaction) {
        this.capturedTransaction = transaction;
        return;
      }
      transaction.steps.forEach((step) => {
        var _this$capturedTransac;
        return (_this$capturedTransac = this.capturedTransaction) === null || _this$capturedTransac === void 0 ? void 0 : _this$capturedTransac.step(step);
      });
      return;
    }
    let { state, transactions } = this.state.applyTransaction(transaction), selectionHasChanged = !this.state.selection.eq(state.selection), rootTrWasApplied = transactions.includes(transaction), prevState = this.state;
    if (this.emit("beforeTransaction", {
      editor: this,
      transaction,
      nextState: state
    }), !rootTrWasApplied) return;
    this.view.updateState(state), this.emit("transaction", {
      editor: this,
      transaction,
      appendedTransactions: transactions.slice(1)
    }), selectionHasChanged && this.emit("selectionUpdate", {
      editor: this,
      transaction
    });
    let mostRecentFocusTr = transactions.findLast((tr2) => tr2.getMeta("focus") || tr2.getMeta("blur")), focus2 = mostRecentFocusTr?.getMeta("focus"), blur2 = mostRecentFocusTr?.getMeta("blur");
    focus2 && this.emit("focus", {
      editor: this,
      event: focus2.event,
      transaction: mostRecentFocusTr
    }), blur2 && this.emit("blur", {
      editor: this,
      event: blur2.event,
      transaction: mostRecentFocusTr
    }), !(transaction.getMeta("preventUpdate") || !transactions.some((tr2) => tr2.docChanged) || prevState.doc.eq(state.doc)) && this.emit("update", {
      editor: this,
      transaction,
      appendedTransactions: transactions.slice(1)
    });
  }
  /**
  * Get attributes of the currently selected node or mark.
  */
  getAttributes(nameOrType) {
    return getAttributes(this.state, nameOrType);
  }
  isActive(nameOrAttributes, attributesOrUndefined) {
    let name = typeof nameOrAttributes == "string" ? nameOrAttributes : null, attributes = typeof nameOrAttributes == "string" ? attributesOrUndefined : nameOrAttributes;
    return isActive(this.state, name, attributes);
  }
  /**
  * Get the document as JSON.
  */
  getJSON() {
    return this.state.doc.toJSON();
  }
  /**
  * Get the document as HTML.
  */
  getHTML() {
    return getHTMLFromFragment(this.state.doc.content, this.schema);
  }
  /**
  * Get the document as text.
  */
  getText(options) {
    let { blockSeparator = `

`, textSerializers = {} } = options || {};
    return getText2(this.state.doc, {
      blockSeparator,
      textSerializers: {
        ...getTextSerializersFromSchema(this.schema),
        ...textSerializers
      }
    });
  }
  /**
  * Check if there is no content.
  */
  get isEmpty() {
    return isNodeEmpty(this.state.doc);
  }
  /**
  * Destroy the editor.
  */
  destroy() {
    this.destroyed || (this.destroyed = !0, this.emit("destroy"), this.unmount(), this.removeAllListeners(), this.extensionManager.destroy(), this.extensionManager = null, this.schema = null, this.commandManager = null, this.extensionStorage = {});
  }
  /**
  * Check if the editor is already destroyed.
  */
  get isDestroyed() {
    var _this$editorView$isDe, _this$editorView;
    return (_this$editorView$isDe = (_this$editorView = this.editorView) === null || _this$editorView === void 0 ? void 0 : _this$editorView.isDestroyed) !== null && _this$editorView$isDe !== void 0 ? _this$editorView$isDe : !0;
  }
  $node(selector, attributes) {
    var _this$$doc;
    return ((_this$$doc = this.$doc) === null || _this$$doc === void 0 ? void 0 : _this$$doc.querySelector(selector, attributes)) || null;
  }
  $nodes(selector, attributes) {
    var _this$$doc2;
    return ((_this$$doc2 = this.$doc) === null || _this$$doc2 === void 0 ? void 0 : _this$$doc2.querySelectorAll(selector, attributes)) || null;
  }
  $pos(pos) {
    let $pos = this.state.doc.resolve(pos), node = pos > 0 && $pos.nodeAfter && !$pos.nodeAfter.isText && $pos.nodeAfter.isAtom ? $pos.nodeAfter : null;
    return new NodePos($pos, this, !1, node);
  }
  get $doc() {
    return this.$pos(0);
  }
};
function markInputRule(config) {
  return new InputRule({
    find: config.find,
    handler: ({ state, range, match }) => {
      let attributes = callOrReturn(config.getAttributes, void 0, match);
      if (attributes === !1 || attributes === null) return null;
      let { tr: tr2 } = state, captureGroup = match[match.length - 1], fullMatch = match[0];
      if (captureGroup) {
        let startSpaces = fullMatch.search(/\S/), textStart = range.from + fullMatch.indexOf(captureGroup), textEnd = textStart + captureGroup.length;
        if (getMarksBetween(range.from, range.to, state.doc).filter((item) => item.mark.type.excluded.find((type) => type === config.type && type !== item.mark.type)).filter((item) => item.to > textStart).length) return null;
        textEnd < range.to && tr2.delete(textEnd, range.to), textStart > range.from && tr2.delete(range.from + startSpaces, textStart);
        let markEnd = range.from + startSpaces + captureGroup.length;
        tr2.addMark(range.from + startSpaces, markEnd, config.type.create(attributes || {})), tr2.removeStoredMark(config.type);
      }
    },
    undoable: config.undoable
  });
}
function nodeInputRule(config) {
  return new InputRule({
    find: config.find,
    handler: ({ state, range, match }) => {
      let attributes = callOrReturn(config.getAttributes, void 0, match) || {}, { tr: tr2 } = state, start2 = range.from, end = range.to, newNode = config.type.create(attributes);
      if (match[1]) {
        let matchStart = start2 + match[0].lastIndexOf(match[1]);
        if (matchStart > end ? matchStart = end : end = matchStart + match[1].length, range.to - range.from < match[0].length) {
          let lastChar = match[0][match[0].length - 1];
          tr2.insertText(lastChar, start2 + match[0].length - 1);
        }
        tr2.replaceWith(matchStart, end, newNode);
      } else if (match[0]) {
        let insertionStart = config.type.isInline ? start2 : start2 - 1;
        tr2.insert(insertionStart, config.type.create(attributes)).delete(tr2.mapping.map(start2), tr2.mapping.map(end));
      }
      tr2.scrollIntoView();
    },
    undoable: config.undoable
  });
}
function textblockTypeInputRule(config) {
  return new InputRule({
    find: config.find,
    handler: ({ state, range, match }) => {
      let $start = state.doc.resolve(range.from), attributes = callOrReturn(config.getAttributes, void 0, match) || {};
      if (!$start.node(-1).canReplaceWith($start.index(-1), $start.indexAfter(-1), config.type)) return null;
      state.tr.delete(range.from, range.to).setBlockType(range.from, range.from, config.type, attributes);
    },
    undoable: config.undoable
  });
}
function wrappingInputRule(config) {
  return new InputRule({
    find: config.find,
    handler: ({ state, range, match, chain }) => {
      let attributes = callOrReturn(config.getAttributes, void 0, match) || {}, tr2 = state.tr.delete(range.from, range.to), blockRange = tr2.doc.resolve(range.from).blockRange(), wrapping = blockRange && findWrapping(blockRange, config.type, attributes);
      if (!wrapping) return null;
      if (tr2.wrap(blockRange, wrapping), config.keepMarks && config.editor) {
        let { selection, storedMarks } = state, { splittableMarks } = config.editor.extensionManager, marks = storedMarks || selection.$to.parentOffset && selection.$from.marks();
        if (marks) {
          let filteredMarks = marks.filter((mark) => splittableMarks.includes(mark.type.name));
          tr2.ensureMarks(filteredMarks);
        }
      }
      if (config.keepAttributes) {
        let nodeType = config.type.name === "bulletList" || config.type.name === "orderedList" ? "listItem" : "taskList";
        chain().updateAttributes(nodeType, attributes).run();
      }
      let before = tr2.doc.resolve(range.from - 1).nodeBefore;
      before && before.type === config.type && canJoin(tr2.doc, range.from - 1) && (!config.joinPredicate || config.joinPredicate(match, before)) && tr2.join(range.from - 1);
    },
    undoable: config.undoable
  });
}
var Node2 = class Node3 extends Extendable {
  constructor(..._args) {
    super(..._args), this.type = "node";
  }
  /**
  * Create a new Node instance
  * @param config - Node configuration object or a function that returns a configuration object
  */
  static create(config = {}) {
    let resolvedConfig = typeof config == "function" ? config() : config;
    return new Node3(resolvedConfig);
  }
  configure(options) {
    return super.configure(options);
  }
  extend(extendedConfig) {
    let resolvedConfig = typeof extendedConfig == "function" ? extendedConfig() : extendedConfig;
    return super.extend(resolvedConfig);
  }
};
function markPasteRule(config) {
  return new PasteRule({
    find: config.find,
    handler: ({ state, range, match, pasteEvent }) => {
      let attributes = callOrReturn(config.getAttributes, void 0, match, pasteEvent);
      if (attributes === !1 || attributes === null) return null;
      let { tr: tr2 } = state, captureGroup = match[match.length - 1], fullMatch = match[0], markEnd = range.to;
      if (captureGroup) {
        let startSpaces = fullMatch.search(/\S/), textStart = range.from + fullMatch.indexOf(captureGroup), textEnd = textStart + captureGroup.length;
        if (getMarksBetween(range.from, range.to, state.doc).filter((item) => item.mark.type.excluded.find((type) => type === config.type && type !== item.mark.type)).filter((item) => item.to > textStart).length) return null;
        textEnd < range.to && tr2.delete(textEnd, range.to), textStart > range.from && tr2.delete(range.from + startSpaces, textStart), markEnd = range.from + startSpaces + captureGroup.length, tr2.addMark(range.from + startSpaces, markEnd, config.type.create(attributes || {})), match.index !== void 0 && match.input !== void 0 && match.index + match[0].length >= match.input.length || tr2.removeStoredMark(config.type);
      }
    }
  });
}

// node_modules/@tiptap/core/dist/jsx-runtime/jsx-runtime.js
var jsxElements = /* @__PURE__ */ new WeakSet(), jsxFragments = /* @__PURE__ */ new WeakSet();
function createJSXElement(spec) {
  let element = spec;
  return jsxElements.add(element), element;
}
function isJSXElement(value) {
  return Array.isArray(value) && jsxElements.has(value);
}
function flattenFragmentChildren(children) {
  return children.flatMap((child) => child == null ? [] : Array.isArray(child) && jsxFragments.has(child) && !isJSXElement(child) ? flattenFragmentChildren(child) : [child]);
}
function render(tag, attributes) {
  if (tag === "slot") return 0;
  if (tag instanceof Function) {
    let result = tag(attributes);
    return Array.isArray(result) && !isJSXElement(result) && !jsxFragments.has(result) ? createJSXElement(result) : result;
  }
  let { children, ...rest } = attributes ?? {};
  if (tag === "svg") throw new Error("SVG elements are not supported in the JSX syntax, use the array syntax instead");
  if (Array.isArray(children)) {
    if (isJSXElement(children)) return createJSXElement([
      tag,
      rest,
      children
    ]);
    if (children.length === 0) return createJSXElement([tag, rest]);
    let flattenedChildren = flattenFragmentChildren(children);
    return flattenedChildren.length === 0 ? createJSXElement([tag, rest]) : createJSXElement([
      tag,
      rest,
      ...flattenedChildren
    ]);
  }
  return children != null ? createJSXElement([
    tag,
    rest,
    children
  ]) : createJSXElement([tag, rest]);
}
var h = (tag, attributes) => render(tag, attributes);

// node_modules/@tiptap/extension-blockquote/dist/index.js
var handleBackspace = (editor2, type) => {
  var _previous$lastChild;
  let { state } = editor2, { selection } = state;
  if (!selection.empty) return !1;
  let { $from } = selection;
  if ($from.parentOffset !== 0) return !1;
  let parentDepth = $from.depth - 1;
  if (parentDepth < 0) return !1;
  let parent = $from.node(parentDepth), index = $from.index(parentDepth);
  if (index === 0) return !1;
  if (parent.type === type) return editor2.commands.lift(type.name);
  let previous = parent.child(index - 1);
  if (previous.type !== type || !(!((_previous$lastChild = previous.lastChild) === null || _previous$lastChild === void 0) && _previous$lastChild.isTextblock)) return !1;
  let targetPos = $from.before() - 1 - 1;
  return editor2.commands.command(({ tr: tr2, dispatch }) => {
    if (!dispatch) return !0;
    let content = $from.parent.content, slice2 = new Slice(content, 0, 0);
    return tr2.replace(targetPos, $from.after(), slice2), tr2.setSelection(TextSelection.create(tr2.doc, targetPos)), tr2.scrollIntoView(), dispatch(tr2), !0;
  });
}, inputRegex = /^\s*>\s$/, Blockquote = Node2.create({
  name: "blockquote",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  content: "block+",
  group: "block",
  defining: !0,
  parseHTML() {
    return [{ tag: "blockquote" }];
  },
  renderHTML({ HTMLAttributes }) {
    return /* @__PURE__ */ h("blockquote", {
      ...mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      children: /* @__PURE__ */ h("slot", {})
    });
  },
  parseMarkdown: (token, helpers) => {
    var _helpers$parseBlockCh;
    let parseBlockChildren = (_helpers$parseBlockCh = helpers.parseBlockChildren) !== null && _helpers$parseBlockCh !== void 0 ? _helpers$parseBlockCh : helpers.parseChildren;
    return helpers.createNode("blockquote", void 0, parseBlockChildren(token.tokens || []));
  },
  renderMarkdown: (node, h3) => {
    if (!node.content) return "";
    let prefix2 = ">", result = [];
    return node.content.forEach((child, index) => {
      var _h$renderChild, _h$renderChild2;
      let linesWithPrefix = ((_h$renderChild = (_h$renderChild2 = h3.renderChild) === null || _h$renderChild2 === void 0 ? void 0 : _h$renderChild2.call(h3, child, index)) !== null && _h$renderChild !== void 0 ? _h$renderChild : h3.renderChildren([child])).split(`
`).map((line) => line.trim() === "" ? prefix2 : `${prefix2} ${line}`);
      result.push(linesWithPrefix.join(`
`));
    }), result.join(`
${prefix2}
`);
  },
  addCommands() {
    return {
      setBlockquote: () => ({ commands }) => commands.wrapIn(this.name),
      toggleBlockquote: () => ({ commands }) => commands.toggleWrap(this.name),
      unsetBlockquote: () => ({ commands }) => commands.lift(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-b": () => this.editor.commands.toggleBlockquote(),
      Backspace: () => handleBackspace(this.editor, this.type)
    };
  },
  addInputRules() {
    return [wrappingInputRule({
      find: inputRegex,
      type: this.type
    })];
  }
});

// node_modules/@tiptap/extension-bold/dist/index.js
var starInputRegex = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, starPasteRegex = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, underscoreInputRegex = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, underscorePasteRegex = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, Bold = Mark2.create({
  name: "bold",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "strong" },
      {
        tag: "b",
        getAttrs: (node) => node.style.fontWeight !== "normal" && null
      },
      {
        style: "font-weight=400",
        clearMark: (mark) => mark.type.name === this.name
      },
      {
        style: "font-weight",
        getAttrs: (value) => /^(bold(er)?|[5-9]\d{2,})$/.test(value) && null
      }
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return /* @__PURE__ */ h("strong", {
      ...mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      children: /* @__PURE__ */ h("slot", {})
    });
  },
  markdownTokenName: "strong",
  parseMarkdown: (token, helpers) => helpers.applyMark("bold", helpers.parseInline(token.tokens || [])),
  markdownOptions: { htmlReopen: {
    open: "<strong>",
    close: "</strong>"
  } },
  renderMarkdown: (node, h3) => `**${h3.renderChildren(node)}**`,
  addCommands() {
    return {
      setBold: () => ({ commands }) => commands.setMark(this.name),
      toggleBold: () => ({ commands }) => commands.toggleMark(this.name),
      unsetBold: () => ({ commands }) => commands.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-b": () => this.editor.commands.toggleBold(),
      "Mod-B": () => this.editor.commands.toggleBold()
    };
  },
  addInputRules() {
    return [markInputRule({
      find: starInputRegex,
      type: this.type
    }), markInputRule({
      find: underscoreInputRegex,
      type: this.type
    })];
  },
  addPasteRules() {
    return [markPasteRule({
      find: starPasteRegex,
      type: this.type
    }), markPasteRule({
      find: underscorePasteRegex,
      type: this.type
    })];
  }
});

// node_modules/@tiptap/extension-code/dist/index.js
var inputRegexMatch = (text2) => {
  let match = /`([^`]+)`(?!`)$/.exec(text2);
  return !match || match.index > 0 && text2[match.index - 1] === "`" ? null : {
    index: match.index,
    text: match[0],
    replaceWith: match[1]
  };
}, pasteRegexMatch = (text2) => {
  let regex = /`([^`]+)`(?!`)/g, matches2 = [], match;
  for (; (match = regex.exec(text2)) !== null; )
    match.index > 0 && text2[match.index - 1] === "`" || matches2.push({
      index: match.index,
      text: match[0],
      replaceWith: match[1]
    });
  return matches2;
};
function shortestUnusedBacktickRun(text2) {
  let runs = new Set((text2.match(/`+/g) || []).map((run3) => run3.length)), length = 1;
  for (; runs.has(length); ) length += 1;
  return length;
}
var Code = Mark2.create({
  name: "code",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  excludes: "_",
  code: !0,
  exitable: !0,
  parseHTML() {
    return [{ tag: "code" }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "code",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ];
  },
  markdownTokenName: "codespan",
  parseMarkdown: (token, helpers) => helpers.applyMark("code", [{
    type: "text",
    text: token.text || ""
  }]),
  renderMarkdown: (node, h3, context) => {
    var _context$meta;
    if (!node.content) return "";
    let markText = typeof (context == null || (_context$meta = context.meta) === null || _context$meta === void 0 ? void 0 : _context$meta.markText) == "string" ? context.meta.markText : "", fence = "`".repeat(shortestUnusedBacktickRun(markText)), padding = markText.startsWith("`") || markText.endsWith("`") ? " " : "";
    return `${fence}${padding}${h3.renderChildren(node.content)}${padding}${fence}`;
  },
  addCommands() {
    return {
      setCode: () => ({ commands }) => commands.setMark(this.name),
      toggleCode: () => ({ commands }) => commands.toggleMark(this.name),
      unsetCode: () => ({ commands }) => commands.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return { "Mod-e": () => this.editor.commands.toggleCode() };
  },
  addInputRules() {
    return [markInputRule({
      find: inputRegexMatch,
      type: this.type
    })];
  },
  addPasteRules() {
    return [markPasteRule({
      find: pasteRegexMatch,
      type: this.type
    })];
  }
});

// node_modules/@tiptap/extension-code-block/dist/index.js
var DEFAULT_TAB_SIZE = 4, backtickInputRegex = /^```([a-z]+)?[\s\n]$/, tildeInputRegex = /^~~~([a-z]+)?[\s\n]$/, CodeBlock = Node2.create({
  name: "codeBlock",
  addOptions() {
    return {
      languageClassPrefix: "language-",
      exitOnTripleEnter: !0,
      exitOnArrowDown: !0,
      exitOnArrowUp: !0,
      defaultLanguage: null,
      enableTabIndentation: !1,
      tabSize: DEFAULT_TAB_SIZE,
      HTMLAttributes: {}
    };
  },
  content: "text*",
  marks: "",
  group: "block",
  code: !0,
  defining: !0,
  addAttributes() {
    return { language: {
      default: this.options.defaultLanguage,
      parseHTML: (element) => {
        var _element$firstElement;
        let { languageClassPrefix } = this.options;
        if (!languageClassPrefix) return null;
        let language = [...((_element$firstElement = element.firstElementChild) === null || _element$firstElement === void 0 ? void 0 : _element$firstElement.classList) || []].filter((className) => className.startsWith(languageClassPrefix)).map((className) => className.replace(languageClassPrefix, ""))[0];
        return language || null;
      },
      rendered: !1
    } };
  },
  parseHTML() {
    return [{
      tag: "pre",
      preserveWhitespace: "full"
    }];
  },
  renderHTML({ node, HTMLAttributes }) {
    return [
      "pre",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      [
        "code",
        { class: node.attrs.language ? this.options.languageClassPrefix + node.attrs.language : null },
        0
      ]
    ];
  },
  markdownTokenName: "code",
  parseMarkdown: (token, helpers) => {
    var _token$raw, _token$raw2;
    return ((_token$raw = token.raw) === null || _token$raw === void 0 ? void 0 : _token$raw.startsWith("```")) === !1 && ((_token$raw2 = token.raw) === null || _token$raw2 === void 0 ? void 0 : _token$raw2.startsWith("~~~")) === !1 && token.codeBlockStyle !== "indented" ? [] : helpers.createNode("codeBlock", { language: token.lang || null }, token.text ? [helpers.createTextNode(token.text)] : []);
  },
  renderMarkdown: (node, h3) => {
    var _node$attrs;
    let output = "", language = ((_node$attrs = node.attrs) === null || _node$attrs === void 0 ? void 0 : _node$attrs.language) || "";
    return node.content ? output = [
      `\`\`\`${language}`,
      h3.renderChildren(node.content),
      "```"
    ].join(`
`) : output = `\`\`\`${language}

\`\`\``, output;
  },
  addCommands() {
    return {
      setCodeBlock: (attributes) => ({ commands }) => commands.setNode(this.name, attributes),
      toggleCodeBlock: (attributes) => ({ commands }) => commands.toggleNode(this.name, "paragraph", attributes)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(),
      Backspace: () => {
        let { empty: empty2, $anchor } = this.editor.state.selection, isAtStart = $anchor.pos === 1;
        return !empty2 || $anchor.parent.type.name !== this.name ? !1 : isAtStart || !$anchor.parent.textContent.length ? this.editor.commands.clearNodes() : !1;
      },
      Tab: ({ editor: editor2 }) => {
        var _this$options$tabSize;
        if (!this.options.enableTabIndentation) return !1;
        let tabSize = (_this$options$tabSize = this.options.tabSize) !== null && _this$options$tabSize !== void 0 ? _this$options$tabSize : DEFAULT_TAB_SIZE, { state } = editor2, { selection } = state, { $from, empty: empty2 } = selection;
        if ($from.parent.type !== this.type) return !1;
        let indent = " ".repeat(tabSize);
        return empty2 ? editor2.commands.insertContent(indent) : editor2.commands.command(({ tr: tr2 }) => {
          let { from: from2, to } = selection, indentedText = state.doc.textBetween(from2, to, `
`, `
`).split(`
`).map((line) => indent + line).join(`
`);
          return tr2.replaceWith(from2, to, state.schema.text(indentedText)), !0;
        });
      },
      "Shift-Tab": ({ editor: editor2 }) => {
        var _this$options$tabSize2;
        if (!this.options.enableTabIndentation) return !1;
        let tabSize = (_this$options$tabSize2 = this.options.tabSize) !== null && _this$options$tabSize2 !== void 0 ? _this$options$tabSize2 : DEFAULT_TAB_SIZE, { state } = editor2, { selection } = state, { $from, empty: empty2 } = selection;
        return $from.parent.type !== this.type ? !1 : empty2 ? editor2.commands.command(({ tr: tr2 }) => {
          var _currentLine$match;
          let { pos } = $from, codeBlockStart = $from.start(), codeBlockEnd = $from.end(), lines = state.doc.textBetween(codeBlockStart, codeBlockEnd, `
`, `
`).split(`
`), currentLineIndex = 0, charCount = 0, relativeCursorPos = pos - codeBlockStart;
          for (let i = 0; i < lines.length; i += 1) {
            if (charCount + lines[i].length >= relativeCursorPos) {
              currentLineIndex = i;
              break;
            }
            charCount += lines[i].length + 1;
          }
          let leadingSpaces = ((_currentLine$match = lines[currentLineIndex].match(/^ */)) === null || _currentLine$match === void 0 ? void 0 : _currentLine$match[0]) || "", spacesToRemove = Math.min(leadingSpaces.length, tabSize);
          if (spacesToRemove === 0) return !0;
          let lineStartPos = codeBlockStart;
          for (let i = 0; i < currentLineIndex; i += 1) lineStartPos += lines[i].length + 1;
          return tr2.delete(lineStartPos, lineStartPos + spacesToRemove), pos - lineStartPos <= spacesToRemove && tr2.setSelection(TextSelection.create(tr2.doc, lineStartPos)), !0;
        }) : editor2.commands.command(({ tr: tr2 }) => {
          let { from: from2, to } = selection, reverseIndentText = state.doc.textBetween(from2, to, `
`, `
`).split(`
`).map((line) => {
            var _line$match;
            let leadingSpaces = ((_line$match = line.match(/^ */)) === null || _line$match === void 0 ? void 0 : _line$match[0]) || "", spacesToRemove = Math.min(leadingSpaces.length, tabSize);
            return line.slice(spacesToRemove);
          }).join(`
`);
          return tr2.replaceWith(from2, to, state.schema.text(reverseIndentText)), !0;
        });
      },
      Enter: ({ editor: editor2 }) => {
        if (!this.options.exitOnTripleEnter) return !1;
        let { state } = editor2, { selection } = state, { $from, empty: empty2 } = selection;
        if (!empty2 || $from.parent.type !== this.type) return !1;
        let isAtEnd = $from.parentOffset === $from.parent.nodeSize - 2, endsWithDoubleNewline = $from.parent.textContent.endsWith(`

`);
        return !isAtEnd || !endsWithDoubleNewline ? !1 : editor2.chain().command(({ tr: tr2 }) => (tr2.delete($from.pos - 2, $from.pos), !0)).exitCode().run();
      },
      ArrowUp: ({ editor: editor2 }) => {
        if (!this.options.exitOnArrowUp) return !1;
        let { state } = editor2, { selection } = state, { $from, empty: empty2 } = selection;
        if (!empty2 || $from.parent.type !== this.type || $from.parentOffset !== 0) return !1;
        let before = $from.before();
        return before > 0 ? !1 : editor2.commands.insertDefaultBlock({ pos: before });
      },
      ArrowDown: ({ editor: editor2 }) => {
        if (!this.options.exitOnArrowDown) return !1;
        let { state } = editor2, { selection, doc: doc3 } = state, { $from, empty: empty2 } = selection;
        if (!empty2 || $from.parent.type !== this.type || $from.parentOffset !== $from.parent.nodeSize - 2) return !1;
        let after = $from.after();
        return after === void 0 ? !1 : doc3.nodeAt(after) ? editor2.commands.command(({ tr: tr2 }) => (tr2.setSelection(Selection.near(doc3.resolve(after))), !0)) : editor2.commands.exitCode();
      }
    };
  },
  addInputRules() {
    return [textblockTypeInputRule({
      find: backtickInputRegex,
      type: this.type,
      getAttributes: (match) => ({ language: match[1] })
    }), textblockTypeInputRule({
      find: tildeInputRegex,
      type: this.type,
      getAttributes: (match) => ({ language: match[1] })
    })];
  },
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("codeBlockVSCodeHandler"),
      props: { handlePaste: (view, event) => {
        if (!event.clipboardData || this.editor.isActive(this.type.name)) return !1;
        let text2 = event.clipboardData.getData("text/plain"), vscode = event.clipboardData.getData("vscode-editor-data"), vscodeData = vscode ? JSON.parse(vscode) : void 0, language = vscodeData?.mode;
        if (!text2 || !language) return !1;
        let { tr: tr2, schema } = view.state, textNode = schema.text(text2.replace(/\r\n?/g, `
`));
        return tr2.replaceSelectionWith(this.type.create({ language }, textNode)), tr2.selection.$from.parent.type !== this.type && tr2.setSelection(TextSelection.near(tr2.doc.resolve(Math.max(0, tr2.selection.from - 2)))), tr2.setMeta("paste", !0), view.dispatch(tr2), !0;
      } }
    })];
  }
});

// node_modules/@tiptap/extension-document/dist/index.js
var Document = Node2.create({
  name: "doc",
  topNode: !0,
  content: "block+",
  renderMarkdown: (node, h3) => node.content ? h3.renderChildren(node.content, `

`) : ""
});

// node_modules/@tiptap/extension-hard-break/dist/index.js
var HardBreak = Node2.create({
  name: "hardBreak",
  markdownTokenName: "br",
  addOptions() {
    return {
      keepMarks: !0,
      HTMLAttributes: {}
    };
  },
  inline: !0,
  group: "inline",
  selectable: !1,
  linebreakReplacement: !0,
  parseHTML() {
    return [{ tag: "br" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["br", mergeAttributes(this.options.HTMLAttributes, HTMLAttributes)];
  },
  renderText() {
    return `
`;
  },
  renderMarkdown: () => `  
`,
  parseMarkdown: () => ({ type: "hardBreak" }),
  addCommands() {
    return { setHardBreak: () => ({ commands, chain, state, editor: editor2 }) => commands.first([() => commands.exitCode(), () => commands.command(() => {
      let { selection, storedMarks } = state;
      if (selection.$from.parent.type.spec.isolating) return !1;
      let { keepMarks } = this.options, { splittableMarks } = editor2.extensionManager, marks = storedMarks || selection.$to.parentOffset && selection.$from.marks();
      return chain().insertContent({ type: this.name }).command(({ tr: tr2, dispatch }) => {
        if (dispatch && marks && keepMarks) {
          let filteredMarks = marks.filter((mark) => splittableMarks.includes(mark.type.name));
          tr2.ensureMarks(filteredMarks);
        }
        return !0;
      }).scrollIntoView().run();
    })]) };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Enter": () => this.editor.commands.setHardBreak(),
      "Shift-Enter": () => this.editor.commands.setHardBreak()
    };
  }
});

// node_modules/@tiptap/extension-heading/dist/index.js
var Heading = Node2.create({
  name: "heading",
  addOptions() {
    return {
      levels: [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      HTMLAttributes: {}
    };
  },
  content: "inline*",
  group: "block",
  defining: !0,
  addAttributes() {
    return { level: {
      default: 1,
      rendered: !1
    } };
  },
  parseHTML() {
    return this.options.levels.map((level) => ({
      tag: `h${level}`,
      attrs: { level }
    }));
  },
  renderHTML({ node, HTMLAttributes }) {
    return [
      `h${this.options.levels.includes(node.attrs.level) ? node.attrs.level : this.options.levels[0]}`,
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ];
  },
  parseMarkdown(token, helpers) {
    let level = token.depth || 1;
    return this.options.levels.includes(level) ? helpers.createNode("heading", { level }, helpers.parseInline(token.tokens || [])) : helpers.createNode("paragraph", void 0, helpers.parseInline(token.tokens || []));
  },
  renderMarkdown: (node, h3) => {
    var _node$attrs;
    let level = !((_node$attrs = node.attrs) === null || _node$attrs === void 0) && _node$attrs.level ? parseInt(node.attrs.level, 10) : 1, headingChars = "#".repeat(level);
    return node.content ? `${headingChars} ${h3.renderChildren(node.content)}` : "";
  },
  addCommands() {
    return {
      setHeading: (attributes) => ({ commands }) => this.options.levels.includes(attributes.level) ? commands.setNode(this.name, attributes) : !1,
      toggleHeading: (attributes) => ({ commands }) => this.options.levels.includes(attributes.level) ? commands.toggleNode(this.name, "paragraph", attributes) : !1
    };
  },
  addKeyboardShortcuts() {
    return this.options.levels.reduce((items, level) => ({
      ...items,
      [`Mod-Alt-${level}`]: () => this.editor.commands.toggleHeading({ level })
    }), {});
  },
  addInputRules() {
    return this.options.levels.map((level) => textblockTypeInputRule({
      find: new RegExp(`^(#{${Math.min(...this.options.levels)},${level}})\\s$`),
      type: this.type,
      getAttributes: { level }
    }));
  }
});

// node_modules/@tiptap/extension-horizontal-rule/dist/index.js
var HorizontalRule = Node2.create({
  name: "horizontalRule",
  addOptions() {
    return {
      HTMLAttributes: {},
      nextNodeType: "paragraph"
    };
  },
  group: "block",
  parseHTML() {
    return [{ tag: "hr" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["hr", mergeAttributes(this.options.HTMLAttributes, HTMLAttributes)];
  },
  markdownTokenName: "hr",
  parseMarkdown: (token, helpers) => helpers.createNode("horizontalRule"),
  renderMarkdown: () => "---",
  addCommands() {
    return { setHorizontalRule: () => ({ chain, state }) => {
      if (!canInsertNode(state, state.schema.nodes[this.name])) return !1;
      let { selection } = state, { $to: $originTo } = selection, currentChain = chain();
      return isNodeSelection(selection) ? currentChain.insertContentAt($originTo.pos, { type: this.name }) : currentChain.insertContent({ type: this.name }), currentChain.command(({ state: chainState, tr: tr2, dispatch }) => {
        if (dispatch) {
          let { $to } = tr2.selection, posAfter = $to.end();
          if ($to.nodeAfter)
            $to.nodeAfter.isTextblock ? tr2.setSelection(TextSelection.create(tr2.doc, $to.pos + 1)) : $to.nodeAfter.isBlock ? tr2.setSelection(NodeSelection.create(tr2.doc, $to.pos)) : tr2.setSelection(TextSelection.create(tr2.doc, $to.pos));
          else {
            let nodeType = chainState.schema.nodes[this.options.nextNodeType] || $to.parent.type.contentMatch.defaultType, node = nodeType?.create();
            node && (tr2.insert(posAfter, node), tr2.setSelection(TextSelection.create(tr2.doc, posAfter + 1)));
          }
          tr2.scrollIntoView();
        }
        return !0;
      }).run();
    } };
  },
  addInputRules() {
    return [nodeInputRule({
      find: /^(?:---|—-|___\s|\*\*\*\s)$/,
      type: this.type
    })];
  }
});

// node_modules/@tiptap/extension-italic/dist/index.js
var starInputRegex2 = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, starPasteRegex2 = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, underscoreInputRegex2 = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, underscorePasteRegex2 = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, Italic = Mark2.create({
  name: "italic",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "em" },
      {
        tag: "i",
        getAttrs: (node) => node.style.fontStyle !== "normal" && null
      },
      {
        style: "font-style=normal",
        clearMark: (mark) => mark.type.name === this.name
      },
      { style: "font-style=italic" }
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "em",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ];
  },
  addCommands() {
    return {
      setItalic: () => ({ commands }) => commands.setMark(this.name),
      toggleItalic: () => ({ commands }) => commands.toggleMark(this.name),
      unsetItalic: () => ({ commands }) => commands.unsetMark(this.name)
    };
  },
  markdownTokenName: "em",
  parseMarkdown: (token, helpers) => helpers.applyMark("italic", helpers.parseInline(token.tokens || [])),
  markdownOptions: { htmlReopen: {
    open: "<em>",
    close: "</em>"
  } },
  renderMarkdown: (node, h3) => `*${h3.renderChildren(node)}*`,
  addKeyboardShortcuts() {
    return {
      "Mod-i": () => this.editor.commands.toggleItalic(),
      "Mod-I": () => this.editor.commands.toggleItalic()
    };
  },
  addInputRules() {
    return [markInputRule({
      find: starInputRegex2,
      type: this.type
    }), markInputRule({
      find: underscoreInputRegex2,
      type: this.type
    })];
  },
  addPasteRules() {
    return [markPasteRule({
      find: starPasteRegex2,
      type: this.type
    }), markPasteRule({
      find: underscorePasteRegex2,
      type: this.type
    })];
  }
});

// node_modules/linkifyjs/dist/linkify.mjs
var encodedTlds = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5m\xF6gensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", encodedUtlds = "\u03B5\u03BB1\u03C52\u0431\u04331\u0435\u043B3\u0434\u0435\u0442\u04384\u0435\u044E2\u043A\u0430\u0442\u043E\u043B\u0438\u043A6\u043E\u043C3\u043C\u043A\u04342\u043E\u043D1\u0441\u043A\u0432\u04306\u043E\u043D\u043B\u0430\u0439\u043D5\u0440\u04333\u0440\u0443\u04412\u04442\u0441\u0430\u0439\u04423\u0440\u04313\u0443\u043A\u04403\u049B\u0430\u04373\u0570\u0561\u05753\u05D9\u05E9\u05E8\u05D0\u05DC5\u05E7\u05D5\u05DD3\u0627\u0628\u0648\u0638\u0628\u064A5\u0631\u0627\u0645\u0643\u06485\u0644\u0627\u0631\u062F\u06464\u0628\u062D\u0631\u064A\u06465\u062C\u0632\u0627\u0626\u06315\u0633\u0639\u0648\u062F\u064A\u06296\u0639\u0644\u064A\u0627\u06465\u0645\u063A\u0631\u06285\u0645\u0627\u0631\u0627\u062A5\u06CC\u0631\u0627\u06465\u0628\u0627\u0631\u062A2\u0632\u0627\u06314\u064A\u062A\u06433\u06BE\u0627\u0631\u062A5\u062A\u0648\u0646\u06334\u0633\u0648\u062F\u0627\u06463\u0631\u064A\u06295\u0634\u0628\u0643\u06294\u0639\u0631\u0627\u06422\u06282\u0645\u0627\u06464\u0641\u0644\u0633\u0637\u064A\u06466\u0642\u0637\u06313\u0643\u0627\u062B\u0648\u0644\u064A\u06436\u0648\u06453\u0645\u0635\u06312\u0644\u064A\u0633\u064A\u06275\u0648\u0631\u064A\u062A\u0627\u0646\u064A\u06277\u0642\u06394\u0647\u0645\u0631\u0627\u06475\u067E\u0627\u06A9\u0633\u062A\u0627\u06467\u0680\u0627\u0631\u062A4\u0915\u0949\u092E3\u0928\u0947\u091F3\u092D\u093E\u0930\u09240\u092E\u094D3\u094B\u09245\u0938\u0902\u0917\u0920\u09285\u09AC\u09BE\u0982\u09B2\u09BE5\u09AD\u09BE\u09B0\u09A42\u09F0\u09A44\u0A2D\u0A3E\u0A30\u0A244\u0AAD\u0ABE\u0AB0\u0AA44\u0B2D\u0B3E\u0B30\u0B244\u0B87\u0BA8\u0BCD\u0BA4\u0BBF\u0BAF\u0BBE6\u0BB2\u0B99\u0BCD\u0B95\u0BC86\u0B9A\u0BBF\u0B99\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD11\u0C2D\u0C3E\u0C30\u0C24\u0C4D5\u0CAD\u0CBE\u0CB0\u0CA44\u0D2D\u0D3E\u0D30\u0D24\u0D025\u0DBD\u0D82\u0D9A\u0DCF4\u0E04\u0E2D\u0E213\u0E44\u0E17\u0E223\u0EA5\u0EB2\u0EA73\u10D2\u10D42\u307F\u3093\u306A3\u30A2\u30DE\u30BE\u30F34\u30AF\u30E9\u30A6\u30C94\u30B0\u30FC\u30B0\u30EB4\u30B3\u30E02\u30B9\u30C8\u30A23\u30BB\u30FC\u30EB3\u30D5\u30A1\u30C3\u30B7\u30E7\u30F36\u30DD\u30A4\u30F3\u30C84\u4E16\u754C2\u4E2D\u4FE11\u56FD1\u570B1\u6587\u7F513\u4E9A\u9A6C\u900A3\u4F01\u4E1A2\u4F5B\u5C712\u4FE1\u606F2\u5065\u5EB72\u516B\u53662\u516C\u53F81\u76CA2\u53F0\u6E7E1\u70632\u5546\u57CE1\u5E971\u68072\u5609\u91CC0\u5927\u9152\u5E975\u5728\u7EBF2\u5927\u62FF2\u5929\u4E3B\u65593\u5A31\u4E502\u5BB6\u96FB2\u5E7F\u4E1C2\u5FAE\u535A2\u6148\u55842\u6211\u7231\u4F603\u624B\u673A2\u62DB\u80582\u653F\u52A11\u5E9C2\u65B0\u52A0\u57612\u95FB2\u65F6\u5C1A2\u66F8\u7C4D2\u673A\u67842\u6DE1\u9A6C\u95213\u6E38\u620F2\u6FB3\u95802\u70B9\u770B2\u79FB\u52A82\u7EC4\u7EC7\u673A\u67844\u7F51\u57401\u5E971\u7AD91\u7EDC2\u8054\u901A2\u8C37\u6B4C2\u8D2D\u72692\u901A\u8CA92\u96C6\u56E22\u96FB\u8A0A\u76C8\u79D14\u98DE\u5229\u6D663\u98DF\u54C12\u9910\u53852\u9999\u683C\u91CC\u62C93\u6E2F2\uB2F7\uB1371\uCEF42\uC0BC\uC1312\uD55C\uAD6D2", numeric = "numeric", ascii = "ascii", alpha = "alpha", asciinumeric = "asciinumeric", alphanumeric = "alphanumeric", domain = "domain", emoji = "emoji", scheme = "scheme", slashscheme = "slashscheme", whitespace = "whitespace";
function registerGroup(name, groups) {
  return name in groups || (groups[name] = []), groups[name];
}
function addToGroups(t2, flags, groups) {
  flags[numeric] && (flags[asciinumeric] = !0, flags[alphanumeric] = !0), flags[ascii] && (flags[asciinumeric] = !0, flags[alpha] = !0), flags[asciinumeric] && (flags[alphanumeric] = !0), flags[alpha] && (flags[alphanumeric] = !0), flags[alphanumeric] && (flags[domain] = !0), flags[emoji] && (flags[domain] = !0);
  for (let k in flags) {
    let group = registerGroup(k, groups);
    group.indexOf(t2) < 0 && group.push(t2);
  }
}
function flagsForToken(t2, groups) {
  let result = {};
  for (let c in groups)
    groups[c].indexOf(t2) >= 0 && (result[c] = !0);
  return result;
}
function State(token = null) {
  this.j = {}, this.jr = [], this.jd = null, this.t = token;
}
State.groups = {};
State.prototype = {
  accepts() {
    return !!this.t;
  },
  /**
   * Follow an existing transition from the given input to the next state.
   * Does not mutate.
   * @param {string} input character or token type to transition on
   * @returns {?State<T>} the next state, if any
   */
  go(input) {
    let state = this, nextState = state.j[input];
    if (nextState)
      return nextState;
    for (let i = 0; i < state.jr.length; i++) {
      let regex = state.jr[i][0], nextState2 = state.jr[i][1];
      if (nextState2 && regex.test(input))
        return nextState2;
    }
    return state.jd;
  },
  /**
   * Whether the state has a transition for the given input. Set the second
   * argument to true to only look for an exact match (and not a default or
   * regular-expression-based transition)
   * @param {string} input
   * @param {boolean} exactOnly
   */
  has(input, exactOnly = !1) {
    return exactOnly ? input in this.j : !!this.go(input);
  },
  /**
   * Short for "transition all"; create a transition from the array of items
   * in the given list to the same final resulting state.
   * @param {string | string[]} inputs Group of inputs to transition on
   * @param {Transition<T> | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   */
  ta(inputs, next, flags, groups) {
    for (let i = 0; i < inputs.length; i++)
      this.tt(inputs[i], next, flags, groups);
  },
  /**
   * Short for "take regexp transition"; defines a transition for this state
   * when it encounters a token which matches the given regular expression
   * @param {RegExp} regexp Regular expression transition (populate first)
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  tr(regexp, next, flags, groups) {
    groups = groups || State.groups;
    let nextState;
    return next && next.j ? nextState = next : (nextState = new State(next), flags && groups && addToGroups(next, flags, groups)), this.jr.push([regexp, nextState]), nextState;
  },
  /**
   * Short for "take transitions", will take as many sequential transitions as
   * the length of the given input and returns the
   * resulting final state.
   * @param {string | string[]} input
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  ts(input, next, flags, groups) {
    let state = this, len = input.length;
    if (!len)
      return state;
    for (let i = 0; i < len - 1; i++)
      state = state.tt(input[i]);
    return state.tt(input[len - 1], next, flags, groups);
  },
  /**
   * Short for "take transition", this is a method for building/working with
   * state machines.
   *
   * If a state already exists for the given input, returns it.
   *
   * If a token is specified, that state will emit that token when reached by
   * the linkify engine.
   *
   * If no state exists, it will be initialized with some default transitions
   * that resemble existing default transitions.
   *
   * If a state is given for the second argument, that state will be
   * transitioned to on the given input regardless of what that input
   * previously did.
   *
   * Specify a token group flags to define groups that this token belongs to.
   * The token will be added to corresponding entires in the given groups
   * object.
   *
   * @param {string} input character, token type to transition on
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of groups
   * @returns {State<T>} taken after the given input
   */
  tt(input, next, flags, groups) {
    groups = groups || State.groups;
    let state = this;
    if (next && next.j)
      return state.j[input] = next, next;
    let t2 = next, nextState, templateState = state.go(input);
    if (templateState ? (nextState = new State(), Object.assign(nextState.j, templateState.j), nextState.jr.push.apply(nextState.jr, templateState.jr), nextState.jd = templateState.jd, nextState.t = templateState.t) : nextState = new State(), t2) {
      if (groups)
        if (nextState.t && typeof nextState.t == "string") {
          let allFlags = Object.assign(flagsForToken(nextState.t, groups), flags);
          addToGroups(t2, allFlags, groups);
        } else flags && addToGroups(t2, flags, groups);
      nextState.t = t2;
    }
    return state.j[input] = nextState, nextState;
  }
};
var ta = (state, input, next, flags, groups) => state.ta(input, next, flags, groups), tr = (state, regexp, next, flags, groups) => state.tr(regexp, next, flags, groups), ts = (state, input, next, flags, groups) => state.ts(input, next, flags, groups), tt = (state, input, next, flags, groups) => state.tt(input, next, flags, groups), WORD = "WORD", UWORD = "UWORD", ASCIINUMERICAL = "ASCIINUMERICAL", ALPHANUMERICAL = "ALPHANUMERICAL", LOCALHOST = "LOCALHOST", TLD = "TLD", UTLD = "UTLD", SCHEME = "SCHEME", SLASH_SCHEME = "SLASH_SCHEME", NUM = "NUM", WS = "WS", NL = "NL", OPENBRACE = "OPENBRACE", CLOSEBRACE = "CLOSEBRACE", OPENBRACKET = "OPENBRACKET", CLOSEBRACKET = "CLOSEBRACKET", OPENPAREN = "OPENPAREN", CLOSEPAREN = "CLOSEPAREN", OPENANGLEBRACKET = "OPENANGLEBRACKET", CLOSEANGLEBRACKET = "CLOSEANGLEBRACKET", FULLWIDTHLEFTPAREN = "FULLWIDTHLEFTPAREN", FULLWIDTHRIGHTPAREN = "FULLWIDTHRIGHTPAREN", LEFTCORNERBRACKET = "LEFTCORNERBRACKET", RIGHTCORNERBRACKET = "RIGHTCORNERBRACKET", LEFTWHITECORNERBRACKET = "LEFTWHITECORNERBRACKET", RIGHTWHITECORNERBRACKET = "RIGHTWHITECORNERBRACKET", FULLWIDTHLESSTHAN = "FULLWIDTHLESSTHAN", FULLWIDTHGREATERTHAN = "FULLWIDTHGREATERTHAN", AMPERSAND = "AMPERSAND", APOSTROPHE = "APOSTROPHE", ASTERISK = "ASTERISK", AT = "AT", BACKSLASH = "BACKSLASH", BACKTICK = "BACKTICK", CARET = "CARET", COLON = "COLON", COMMA = "COMMA", DOLLAR = "DOLLAR", DOT = "DOT", EQUALS = "EQUALS", EXCLAMATION = "EXCLAMATION", HYPHEN = "HYPHEN", PERCENT = "PERCENT", PIPE = "PIPE", PLUS = "PLUS", POUND = "POUND", QUERY = "QUERY", QUOTE = "QUOTE", FULLWIDTHMIDDLEDOT = "FULLWIDTHMIDDLEDOT", SEMI = "SEMI", SLASH = "SLASH", TILDE = "TILDE", UNDERSCORE = "UNDERSCORE", EMOJI$1 = "EMOJI", SYM = "SYM", tk = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ALPHANUMERICAL,
  AMPERSAND,
  APOSTROPHE,
  ASCIINUMERICAL,
  ASTERISK,
  AT,
  BACKSLASH,
  BACKTICK,
  CARET,
  CLOSEANGLEBRACKET,
  CLOSEBRACE,
  CLOSEBRACKET,
  CLOSEPAREN,
  COLON,
  COMMA,
  DOLLAR,
  DOT,
  EMOJI: EMOJI$1,
  EQUALS,
  EXCLAMATION,
  FULLWIDTHGREATERTHAN,
  FULLWIDTHLEFTPAREN,
  FULLWIDTHLESSTHAN,
  FULLWIDTHMIDDLEDOT,
  FULLWIDTHRIGHTPAREN,
  HYPHEN,
  LEFTCORNERBRACKET,
  LEFTWHITECORNERBRACKET,
  LOCALHOST,
  NL,
  NUM,
  OPENANGLEBRACKET,
  OPENBRACE,
  OPENBRACKET,
  OPENPAREN,
  PERCENT,
  PIPE,
  PLUS,
  POUND,
  QUERY,
  QUOTE,
  RIGHTCORNERBRACKET,
  RIGHTWHITECORNERBRACKET,
  SCHEME,
  SEMI,
  SLASH,
  SLASH_SCHEME,
  SYM,
  TILDE,
  TLD,
  UNDERSCORE,
  UTLD,
  UWORD,
  WORD,
  WS
}), ASCII_LETTER = /[a-z]/, LETTER = /[a-z]/i, EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try {
  LETTER = new RegExp("\\p{L}", "u"), EMOJI = new RegExp("\\p{Emoji}", "u");
} catch {
}
var DIGIT = /\d/, SPACE = /\s/;
var CR = "\r", LF = `
`, EMOJI_VARIATION = "\uFE0F", EMOJI_JOINER = "\u200D", OBJECT_REPLACEMENT = "\uFFFC", tlds = null, utlds = null;
function init$2(customSchemes = []) {
  let groups = {};
  State.groups = groups;
  let Start = new State();
  tlds == null && (tlds = decodeTlds(encodedTlds)), utlds == null && (utlds = decodeTlds(encodedUtlds)), tt(Start, "'", APOSTROPHE), tt(Start, "{", OPENBRACE), tt(Start, "}", CLOSEBRACE), tt(Start, "[", OPENBRACKET), tt(Start, "]", CLOSEBRACKET), tt(Start, "(", OPENPAREN), tt(Start, ")", CLOSEPAREN), tt(Start, "<", OPENANGLEBRACKET), tt(Start, ">", CLOSEANGLEBRACKET), tt(Start, "\uFF08", FULLWIDTHLEFTPAREN), tt(Start, "\uFF09", FULLWIDTHRIGHTPAREN), tt(Start, "\u300C", LEFTCORNERBRACKET), tt(Start, "\u300D", RIGHTCORNERBRACKET), tt(Start, "\u300E", LEFTWHITECORNERBRACKET), tt(Start, "\u300F", RIGHTWHITECORNERBRACKET), tt(Start, "\uFF1C", FULLWIDTHLESSTHAN), tt(Start, "\uFF1E", FULLWIDTHGREATERTHAN), tt(Start, "&", AMPERSAND), tt(Start, "*", ASTERISK), tt(Start, "@", AT), tt(Start, "`", BACKTICK), tt(Start, "^", CARET), tt(Start, ":", COLON), tt(Start, ",", COMMA), tt(Start, "$", DOLLAR), tt(Start, ".", DOT), tt(Start, "=", EQUALS), tt(Start, "!", EXCLAMATION), tt(Start, "-", HYPHEN), tt(Start, "%", PERCENT), tt(Start, "|", PIPE), tt(Start, "+", PLUS), tt(Start, "#", POUND), tt(Start, "?", QUERY), tt(Start, '"', QUOTE), tt(Start, "/", SLASH), tt(Start, ";", SEMI), tt(Start, "~", TILDE), tt(Start, "_", UNDERSCORE), tt(Start, "\\", BACKSLASH), tt(Start, "\u30FB", FULLWIDTHMIDDLEDOT);
  let Num = tr(Start, DIGIT, NUM, {
    [numeric]: !0
  });
  tr(Num, DIGIT, Num);
  let Asciinumeric = tr(Num, ASCII_LETTER, ASCIINUMERICAL, {
    [asciinumeric]: !0
  }), Alphanumeric = tr(Num, LETTER, ALPHANUMERICAL, {
    [alphanumeric]: !0
  }), Word = tr(Start, ASCII_LETTER, WORD, {
    [ascii]: !0
  });
  tr(Word, DIGIT, Asciinumeric), tr(Word, ASCII_LETTER, Word), tr(Asciinumeric, DIGIT, Asciinumeric), tr(Asciinumeric, ASCII_LETTER, Asciinumeric);
  let UWord = tr(Start, LETTER, UWORD, {
    [alpha]: !0
  });
  tr(UWord, ASCII_LETTER), tr(UWord, DIGIT, Alphanumeric), tr(UWord, LETTER, UWord), tr(Alphanumeric, DIGIT, Alphanumeric), tr(Alphanumeric, ASCII_LETTER), tr(Alphanumeric, LETTER, Alphanumeric);
  let Nl2 = tt(Start, LF, NL, {
    [whitespace]: !0
  }), Cr = tt(Start, CR, WS, {
    [whitespace]: !0
  }), Ws = tr(Start, SPACE, WS, {
    [whitespace]: !0
  });
  tt(Start, OBJECT_REPLACEMENT, Ws), tt(Cr, LF, Nl2), tt(Cr, OBJECT_REPLACEMENT, Ws), tr(Cr, SPACE, Ws), tt(Ws, CR), tt(Ws, LF), tr(Ws, SPACE, Ws), tt(Ws, OBJECT_REPLACEMENT, Ws);
  let Emoji = tr(Start, EMOJI, EMOJI$1, {
    [emoji]: !0
  });
  tt(Emoji, "#"), tr(Emoji, EMOJI, Emoji), tt(Emoji, EMOJI_VARIATION, Emoji);
  let EmojiJoiner = tt(Emoji, EMOJI_JOINER);
  tt(EmojiJoiner, "#"), tr(EmojiJoiner, EMOJI, Emoji);
  let wordjr = [[ASCII_LETTER, Word], [DIGIT, Asciinumeric]], uwordjr = [[ASCII_LETTER, null], [LETTER, UWord], [DIGIT, Alphanumeric]];
  for (let i = 0; i < tlds.length; i++)
    fastts(Start, tlds[i], TLD, WORD, wordjr);
  for (let i = 0; i < utlds.length; i++)
    fastts(Start, utlds[i], UTLD, UWORD, uwordjr);
  addToGroups(TLD, {
    tld: !0,
    ascii: !0
  }, groups), addToGroups(UTLD, {
    utld: !0,
    alpha: !0
  }, groups), fastts(Start, "file", SCHEME, WORD, wordjr), fastts(Start, "mailto", SCHEME, WORD, wordjr), fastts(Start, "http", SLASH_SCHEME, WORD, wordjr), fastts(Start, "https", SLASH_SCHEME, WORD, wordjr), fastts(Start, "ftp", SLASH_SCHEME, WORD, wordjr), fastts(Start, "ftps", SLASH_SCHEME, WORD, wordjr), addToGroups(SCHEME, {
    scheme: !0,
    ascii: !0
  }, groups), addToGroups(SLASH_SCHEME, {
    slashscheme: !0,
    ascii: !0
  }, groups), customSchemes = customSchemes.sort((a, b) => a[0] > b[0] ? 1 : -1);
  for (let i = 0; i < customSchemes.length; i++) {
    let sch = customSchemes[i][0], flags = customSchemes[i][1] ? {
      [scheme]: !0
    } : {
      [slashscheme]: !0
    };
    sch.indexOf("-") >= 0 ? flags[domain] = !0 : ASCII_LETTER.test(sch) ? DIGIT.test(sch) ? flags[asciinumeric] = !0 : flags[ascii] = !0 : flags[numeric] = !0, ts(Start, sch, sch, flags);
  }
  return ts(Start, "localhost", LOCALHOST, {
    ascii: !0
  }), Start.jd = new State(SYM), {
    start: Start,
    tokens: Object.assign({
      groups
    }, tk)
  };
}
function run$12(start2, str) {
  let iterable = stringToArray(str.replace(/[A-Z]/g, (c) => c.toLowerCase())), charCount = iterable.length, tokens2 = [], cursor = 0, charCursor = 0;
  for (; charCursor < charCount; ) {
    let state = start2, nextState = null, tokenLength = 0, latestAccepting = null, sinceAccepts = -1, charsSinceAccepts = -1;
    for (; charCursor < charCount && (nextState = state.go(iterable[charCursor])); )
      state = nextState, state.accepts() ? (sinceAccepts = 0, charsSinceAccepts = 0, latestAccepting = state) : sinceAccepts >= 0 && (sinceAccepts += iterable[charCursor].length, charsSinceAccepts++), tokenLength += iterable[charCursor].length, cursor += iterable[charCursor].length, charCursor++;
    cursor -= sinceAccepts, charCursor -= charsSinceAccepts, tokenLength -= sinceAccepts, tokens2.push({
      t: latestAccepting.t,
      // token type/name
      v: str.slice(cursor - tokenLength, cursor),
      // string value
      s: cursor - tokenLength,
      // start index
      e: cursor
      // end index (excluding)
    });
  }
  return tokens2;
}
function stringToArray(str) {
  let result = [], len = str.length, index = 0;
  for (; index < len; ) {
    let first2 = str.charCodeAt(index), second, char = first2 < 55296 || first2 > 56319 || index + 1 === len || (second = str.charCodeAt(index + 1)) < 56320 || second > 57343 ? str[index] : str.slice(index, index + 2);
    result.push(char), index += char.length;
  }
  return result;
}
function fastts(state, input, t2, defaultt, jr) {
  let next, len = input.length;
  for (let i = 0; i < len - 1; i++) {
    let char = input[i];
    state.j[char] ? next = state.j[char] : (next = new State(defaultt), next.jr = jr.slice(), state.j[char] = next), state = next;
  }
  return next = new State(t2), next.jr = jr.slice(), state.j[input[len - 1]] = next, next;
}
function decodeTlds(encoded) {
  let words = [], stack = [], i = 0, digits = "0123456789";
  for (; i < encoded.length; ) {
    let popDigitCount = 0;
    for (; digits.indexOf(encoded[i + popDigitCount]) >= 0; )
      popDigitCount++;
    if (popDigitCount > 0) {
      words.push(stack.join(""));
      for (let popCount = parseInt(encoded.substring(i, i + popDigitCount), 10); popCount > 0; popCount--)
        stack.pop();
      i += popDigitCount;
    } else
      stack.push(encoded[i]), i++;
  }
  return words;
}
var defaults = {
  defaultProtocol: "http",
  events: null,
  format: noop,
  formatHref: noop,
  nl2br: !1,
  tagName: "a",
  target: null,
  rel: null,
  validate: !0,
  truncate: 1 / 0,
  className: null,
  attributes: null,
  ignoreTags: [],
  ignoreClasses: [],
  render: null
};
function Options(opts, defaultRender = null) {
  let o = Object.assign({}, defaults);
  opts && (o = Object.assign(o, opts instanceof Options ? opts.o : opts));
  let ignoredTags = o.ignoreTags, uppercaseIgnoredTags = [];
  for (let i = 0; i < ignoredTags.length; i++)
    uppercaseIgnoredTags.push(ignoredTags[i].toUpperCase());
  this.o = o, defaultRender && (this.defaultRender = defaultRender), this.ignoreTags = uppercaseIgnoredTags, this.ignoreClasses = o.ignoreClasses.slice();
}
Options.prototype = {
  o: defaults,
  /**
   * @type string[]
   */
  ignoreTags: [],
  /**
   * @type string[]
   */
  ignoreClasses: [],
  /**
   * Returns whether a whitespace-separated class attribute contains an
   * ignored class name.
   * @param {unknown} classNames
   * @returns {boolean}
   */
  isIgnoredClass(classNames) {
    if (typeof classNames != "string" || this.ignoreClasses.length === 0)
      return !1;
    let classes = classNames.split(/\s+/);
    for (let i = 0; i < classes.length; i++)
      if (this.ignoreClasses.indexOf(classes[i]) >= 0)
        return !0;
    return !1;
  },
  /**
   * @param {IntermediateRepresentation} ir
   * @returns {any}
   */
  defaultRender(ir) {
    return ir;
  },
  /**
   * Returns true or false based on whether a token should be displayed as a
   * link based on the user options.
   * @param {MultiToken} token
   * @returns {boolean}
   */
  check(token) {
    return this.get("validate", token.toString(), token);
  },
  // Private methods
  /**
   * Resolve an option's value based on the value of the option and the given
   * params. If operator and token are specified and the target option is
   * callable, automatically calls the function with the given argument.
   * @template {keyof Opts} K
   * @param {K} key Name of option to use
   * @param {string} [operator] will be passed to the target option if it's a
   * function. If not specified, RAW function value gets returned
   * @param {MultiToken} [token] The token from linkify.tokenize
   * @returns {Opts[K] | any}
   */
  get(key4, operator, token) {
    let isCallable = operator != null, option = this.o[key4];
    return option && (typeof option == "object" ? (option = token.t in option ? option[token.t] : defaults[key4], typeof option == "function" && isCallable && (option = option(operator, token))) : typeof option == "function" && isCallable && (option = option(operator, token.t, token)), option);
  },
  /**
   * @template {keyof Opts} L
   * @param {L} key Name of options object to use
   * @param {string} [operator]
   * @param {MultiToken} [token]
   * @returns {Opts[L] | any}
   */
  getObj(key4, operator, token) {
    let obj = this.o[key4];
    return typeof obj == "function" && operator != null && (obj = obj(operator, token.t, token)), obj;
  },
  /**
   * Convert the given token to a rendered element that may be added to the
   * calling-interface's DOM
   * @param {MultiToken} token Token to render to an HTML element
   * @returns {any} Render result; e.g., HTML string, DOM element, React
   *   Component, etc.
   */
  render(token) {
    let ir = token.render(this);
    return (this.get("render", null, token) || this.defaultRender)(ir, token.t, token);
  }
};
function noop(val) {
  return val;
}
function MultiToken(value, tokens2) {
  this.t = "token", this.v = value, this.tk = tokens2;
}
MultiToken.prototype = {
  isLink: !1,
  /**
   * Return the string this token represents.
   * @return {string}
   */
  toString() {
    return this.v;
  },
  /**
   * What should the value for this token be in the `href` HTML attribute?
   * Returns the `.toString` value by default.
   * @param {string} [scheme]
   * @return {string}
   */
  toHref(scheme2) {
    return this.toString();
  },
  /**
   * @param {Options} options Formatting options
   * @returns {string}
   */
  toFormattedString(options) {
    let val = this.toString(), truncate = options.get("truncate", val, this), formatted = options.get("format", val, this);
    return truncate && formatted.length > truncate ? formatted.substring(0, truncate) + "\u2026" : formatted;
  },
  /**
   *
   * @param {Options} options
   * @returns {string}
   */
  toFormattedHref(options) {
    return options.get("formatHref", this.toHref(options.get("defaultProtocol")), this);
  },
  /**
   * The start index of this token in the original input string
   * @returns {number}
   */
  startIndex() {
    return this.tk[0].s;
  },
  /**
   * The end index of this token in the original input string (up to this
   * index but not including it)
   * @returns {number}
   */
  endIndex() {
    return this.tk[this.tk.length - 1].e;
  },
  /**
  	Returns an object  of relevant values for this token, which includes keys
  	* type - Kind of token ('url', 'email', etc.)
  	* value - Original text
  	* href - The value that should be added to the anchor tag's href
  		attribute
  		@method toObject
  	@param {string} [protocol] `'http'` by default
  */
  toObject(protocol = defaults.defaultProtocol) {
    return {
      type: this.t,
      value: this.toString(),
      isLink: this.isLink,
      href: this.toHref(protocol),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   *
   * @param {Options} options Formatting option
   */
  toFormattedObject(options) {
    return {
      type: this.t,
      value: this.toFormattedString(options),
      isLink: this.isLink,
      href: this.toFormattedHref(options),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   * Whether this token should be rendered as a link according to the given options
   * @param {Options} options
   * @returns {boolean}
   */
  validate(options) {
    return options.get("validate", this.toString(), this);
  },
  /**
   * Return an object that represents how this link should be rendered.
   * @param {Options} options Formattinng options
   */
  render(options) {
    let token = this, href = this.toHref(options.get("defaultProtocol")), formattedHref = options.get("formatHref", href, this), tagName = options.get("tagName", href, token), content = this.toFormattedString(options), attributes = {}, className = options.get("className", href, token), target = options.get("target", href, token), rel = options.get("rel", href, token), attrs = options.getObj("attributes", href, token), eventListeners = options.getObj("events", href, token);
    return attributes.href = formattedHref, className && (attributes.class = className), target && (attributes.target = target), rel && (attributes.rel = rel), attrs && Object.assign(attributes, attrs), {
      tagName,
      attributes,
      content,
      eventListeners
    };
  }
};
function createTokenClass(type, props) {
  class Token extends MultiToken {
    constructor(value, tokens2) {
      super(value, tokens2), this.t = type;
    }
  }
  for (let p in props)
    Token.prototype[p] = props[p];
  return Token.t = type, Token;
}
var Email = createTokenClass("email", {
  isLink: !0,
  toHref() {
    return "mailto:" + this.toString();
  }
}), Text = createTokenClass("text"), Nl = createTokenClass("nl"), Url = createTokenClass("url", {
  isLink: !0,
  /**
  	Lowercases relevant parts of the domain and adds the protocol if
  	required. Note that this will not escape unsafe HTML characters in the
  	URL.
  		@param {string} [scheme] default scheme (e.g., 'https')
  	@return {string} the full href
  */
  toHref(scheme2 = defaults.defaultProtocol) {
    return this.hasProtocol() ? this.v : `${scheme2}://${this.v}`;
  },
  /**
   * Check whether this URL token has a protocol
   * @return {boolean}
   */
  hasProtocol() {
    let tokens2 = this.tk;
    return tokens2.length >= 2 && tokens2[0].t !== LOCALHOST && tokens2[1].t === COLON;
  }
});
var makeState = (arg) => new State(arg);
function init$1({
  groups
}) {
  let qsAccepting = groups.domain.concat([AMPERSAND, ASTERISK, AT, BACKSLASH, BACKTICK, CARET, DOLLAR, EQUALS, HYPHEN, NUM, PERCENT, PIPE, PLUS, POUND, SLASH, SYM, TILDE, UNDERSCORE]), qsNonAccepting = [APOSTROPHE, COLON, COMMA, DOT, EXCLAMATION, PERCENT, QUERY, QUOTE, SEMI, OPENANGLEBRACKET, CLOSEANGLEBRACKET, OPENBRACE, CLOSEBRACE, CLOSEBRACKET, OPENBRACKET, OPENPAREN, CLOSEPAREN, FULLWIDTHLEFTPAREN, FULLWIDTHRIGHTPAREN, LEFTCORNERBRACKET, RIGHTCORNERBRACKET, LEFTWHITECORNERBRACKET, RIGHTWHITECORNERBRACKET, FULLWIDTHLESSTHAN, FULLWIDTHGREATERTHAN], localpartAccepting = [AMPERSAND, APOSTROPHE, ASTERISK, BACKSLASH, BACKTICK, CARET, DOLLAR, EQUALS, HYPHEN, OPENBRACE, CLOSEBRACE, PERCENT, PIPE, PLUS, POUND, QUERY, SLASH, SYM, TILDE, UNDERSCORE], Start = makeState(), Localpart = tt(Start, TILDE);
  ta(Localpart, localpartAccepting, Localpart), ta(Localpart, groups.domain, Localpart);
  let Domain = makeState(), Scheme = makeState(), SlashScheme = makeState();
  ta(Start, groups.domain, Domain), ta(Start, groups.scheme, Scheme), ta(Start, groups.slashscheme, SlashScheme), ta(Domain, localpartAccepting, Localpart), ta(Domain, groups.domain, Domain);
  let LocalpartAt = tt(Domain, AT);
  tt(Localpart, AT, LocalpartAt), tt(Scheme, AT, LocalpartAt), tt(SlashScheme, AT, LocalpartAt);
  let LocalpartDot = tt(Localpart, DOT);
  ta(LocalpartDot, localpartAccepting, Localpart), ta(LocalpartDot, groups.domain, Localpart);
  let EmailDomain = makeState();
  ta(LocalpartAt, groups.domain, EmailDomain), ta(EmailDomain, groups.domain, EmailDomain);
  let EmailDomainDot = tt(EmailDomain, DOT);
  ta(EmailDomainDot, groups.domain, EmailDomain);
  let Email$1 = makeState(Email);
  ta(EmailDomainDot, groups.tld, Email$1), ta(EmailDomainDot, groups.utld, Email$1), tt(LocalpartAt, LOCALHOST, Email$1);
  let EmailDomainHyphen = tt(EmailDomain, HYPHEN);
  tt(EmailDomainHyphen, HYPHEN, EmailDomainHyphen), ta(EmailDomainHyphen, groups.domain, EmailDomain), ta(Email$1, groups.domain, EmailDomain), tt(Email$1, DOT, EmailDomainDot), tt(Email$1, HYPHEN, EmailDomainHyphen);
  let DomainHyphen = tt(Domain, HYPHEN), DomainDot = tt(Domain, DOT);
  tt(DomainHyphen, HYPHEN, DomainHyphen), ta(DomainHyphen, groups.domain, Domain), ta(DomainDot, localpartAccepting, Localpart), ta(DomainDot, groups.domain, Domain);
  let DomainDotTld = makeState(Url);
  ta(DomainDot, groups.tld, DomainDotTld), ta(DomainDot, groups.utld, DomainDotTld), ta(DomainDotTld, groups.domain, Domain), ta(DomainDotTld, localpartAccepting, Localpart), tt(DomainDotTld, DOT, DomainDot), tt(DomainDotTld, HYPHEN, DomainHyphen), tt(DomainDotTld, AT, LocalpartAt);
  let DomainDotTldColon = tt(DomainDotTld, COLON), DomainDotTldColonPort = makeState(Url);
  ta(DomainDotTldColon, groups.numeric, DomainDotTldColonPort);
  let Url$1 = makeState(Url), UrlNonaccept = makeState();
  ta(Url$1, qsAccepting, Url$1), ta(Url$1, qsNonAccepting, UrlNonaccept), ta(UrlNonaccept, qsAccepting, Url$1), ta(UrlNonaccept, qsNonAccepting, UrlNonaccept), tt(DomainDotTld, SLASH, Url$1), tt(DomainDotTldColonPort, SLASH, Url$1), tt(DomainDotTld, QUERY, UrlNonaccept), tt(DomainDotTld, POUND, Url$1), tt(DomainDotTldColonPort, QUERY, UrlNonaccept), tt(DomainDotTldColonPort, POUND, Url$1);
  let SchemeColon = tt(Scheme, COLON), SlashSchemeColon = tt(SlashScheme, COLON), SlashSchemeColonSlash = tt(SlashSchemeColon, SLASH), UriPrefix = tt(SlashSchemeColonSlash, SLASH);
  ta(Scheme, groups.domain, Domain), tt(Scheme, DOT, DomainDot), tt(Scheme, HYPHEN, DomainHyphen), ta(SlashScheme, groups.domain, Domain), tt(SlashScheme, DOT, DomainDot), tt(SlashScheme, HYPHEN, DomainHyphen), ta(SchemeColon, groups.domain, Url$1), tt(SchemeColon, SLASH, Url$1), tt(SchemeColon, QUERY, Url$1), ta(UriPrefix, groups.domain, Url$1), ta(UriPrefix, qsAccepting, Url$1), tt(UriPrefix, SLASH, Url$1);
  let bracketPairs = [
    [OPENBRACE, CLOSEBRACE],
    // {}
    [OPENBRACKET, CLOSEBRACKET],
    // []
    [OPENPAREN, CLOSEPAREN],
    // ()
    [OPENANGLEBRACKET, CLOSEANGLEBRACKET],
    // <>
    [FULLWIDTHLEFTPAREN, FULLWIDTHRIGHTPAREN],
    // （）
    [LEFTCORNERBRACKET, RIGHTCORNERBRACKET],
    // 「」
    [LEFTWHITECORNERBRACKET, RIGHTWHITECORNERBRACKET],
    // 『』
    [FULLWIDTHLESSTHAN, FULLWIDTHGREATERTHAN]
    // ＜＞
  ];
  for (let i = 0; i < bracketPairs.length; i++) {
    let [OPEN, CLOSE2] = bracketPairs[i], UrlOpen = tt(Url$1, OPEN);
    tt(UrlNonaccept, OPEN, UrlOpen);
    let UrlOpenQ = makeState(Url);
    ta(UrlOpen, qsAccepting, UrlOpenQ);
    let UrlOpenSyms = makeState();
    ta(UrlOpen, qsNonAccepting, UrlOpenSyms), tt(UrlOpen, CLOSE2, Url$1), ta(UrlOpenQ, qsAccepting, UrlOpenQ), ta(UrlOpenQ, qsNonAccepting, UrlOpenSyms), ta(UrlOpenSyms, qsAccepting, UrlOpenQ), ta(UrlOpenSyms, qsNonAccepting, UrlOpenSyms), tt(UrlOpenQ, CLOSE2, Url$1), tt(UrlOpenSyms, CLOSE2, Url$1);
  }
  return tt(Start, LOCALHOST, DomainDotTld), tt(Start, NL, Nl), {
    start: Start,
    tokens: tk
  };
}
function run2(start2, input, tokens2) {
  let len = tokens2.length, cursor = 0, multis = [], textTokens = [], dead = [];
  for (; cursor < len; ) {
    let state = start2, secondState = null, nextState = null, multiLength = 0, latestAccepting = null, sinceAccepts = -1, visited = [];
    for (; cursor < len && !(secondState = state.go(tokens2[cursor].t)); )
      textTokens.push(tokens2[cursor++]);
    for (; cursor < len && (nextState = secondState || state.go(tokens2[cursor].t)); )
      if (secondState = null, state = nextState, cursor++, multiLength++, state.accepts())
        sinceAccepts = 0, latestAccepting = state, visited = [];
      else if (sinceAccepts >= 0 && sinceAccepts++, visited.push(state), dead[cursor] && dead[cursor].has(state))
        break;
    for (let k = 0, pos = cursor - visited.length + 1; k < visited.length; k++, pos++)
      (dead[pos] || (dead[pos] = /* @__PURE__ */ new Set())).add(visited[k]);
    if (sinceAccepts < 0)
      cursor -= multiLength, cursor < len && (textTokens.push(tokens2[cursor]), cursor++);
    else {
      textTokens.length > 0 && (multis.push(initMultiToken(Text, input, textTokens)), textTokens = []), cursor -= sinceAccepts, multiLength -= sinceAccepts;
      let Multi = latestAccepting.t, subtokens = tokens2.slice(cursor - multiLength, cursor);
      multis.push(initMultiToken(Multi, input, subtokens));
    }
  }
  return textTokens.length > 0 && multis.push(initMultiToken(Text, input, textTokens)), multis;
}
function initMultiToken(Multi, input, tokens2) {
  let startIdx = tokens2[0].s, endIdx = tokens2[tokens2.length - 1].e, value = input.slice(startIdx, endIdx);
  return new Multi(value, tokens2);
}
var warn = typeof console < "u" && console && console.warn || (() => {
}), warnAdvice = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", INIT = {
  scanner: null,
  parser: null,
  tokenQueue: [],
  pluginQueue: [],
  customSchemes: [],
  initialized: !1
};
function reset() {
  return State.groups = {}, INIT.scanner = null, INIT.parser = null, INIT.tokenQueue = [], INIT.pluginQueue = [], INIT.customSchemes = [], INIT.initialized = !1, INIT;
}
function registerCustomProtocol(scheme2, optionalSlashSlash = !1) {
  if (INIT.initialized && warn(`linkifyjs: already initialized - will not register custom scheme "${scheme2}" ${warnAdvice}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(scheme2))
    throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  INIT.customSchemes.push([scheme2, optionalSlashSlash]);
}
function init() {
  INIT.scanner = init$2(INIT.customSchemes);
  for (let i = 0; i < INIT.tokenQueue.length; i++)
    INIT.tokenQueue[i][1]({
      scanner: INIT.scanner
    });
  INIT.parser = init$1(INIT.scanner.tokens);
  for (let i = 0; i < INIT.pluginQueue.length; i++)
    INIT.pluginQueue[i][1]({
      scanner: INIT.scanner,
      parser: INIT.parser
    });
  return INIT.initialized = !0, INIT;
}
function tokenize(str) {
  return INIT.initialized || init(), run2(INIT.parser.start, str, run$12(INIT.scanner.start, str));
}
tokenize.scan = run$12;
function find(str, type = null, opts = null) {
  if (type && typeof type == "object") {
    if (opts)
      throw Error(`linkifyjs: Invalid link type ${type}; must be a string`);
    opts = type, type = null;
  }
  let options = new Options(opts), tokens2 = tokenize(str), filtered = [];
  for (let i = 0; i < tokens2.length; i++) {
    let token = tokens2[i];
    token.isLink && (!type || token.t === type) && options.check(token) && filtered.push(token.toFormattedObject(options));
  }
  return filtered;
}

// node_modules/@tiptap/extension-link/dist/index.js
var UNICODE_WHITESPACE_PATTERN = "[\0- \xA0\u1680\u180E\u2000-\u2029\u205F\u3000]", UNICODE_WHITESPACE_REGEX = new RegExp(UNICODE_WHITESPACE_PATTERN), UNICODE_WHITESPACE_REGEX_END = new RegExp(`${UNICODE_WHITESPACE_PATTERN}$`), UNICODE_WHITESPACE_REGEX_TRAILING = new RegExp(`${UNICODE_WHITESPACE_PATTERN}+$`), UNICODE_WHITESPACE_REGEX_GLOBAL = new RegExp(UNICODE_WHITESPACE_PATTERN, "g");
function unlinkTrailingWhitespace(tr2, range, type) {
  var _rangeEnd$nodeBefore, _insertedText$match;
  let rangeEnd = tr2.doc.resolve(range.to);
  if (!(!((_rangeEnd$nodeBefore = rangeEnd.nodeBefore) === null || _rangeEnd$nodeBefore === void 0) && _rangeEnd$nodeBefore.isText)) return;
  let trailingWhitespace = (_insertedText$match = tr2.doc.textBetween(range.from, range.to, "\uFFFC", "\uFFFC").match(UNICODE_WHITESPACE_REGEX_TRAILING)) === null || _insertedText$match === void 0 ? void 0 : _insertedText$match[0];
  if (!trailingWhitespace) return;
  let whitespaceFrom = range.to - trailingWhitespace.length, linkMarks = getMarksBetween(whitespaceFrom, range.to, tr2.doc).filter((item) => item.mark.type === type);
  if (!linkMarks.length) return;
  let { nodeAfter } = rangeEnd;
  if (nodeAfter && linkMarks.some((item) => item.mark.isInSet(nodeAfter.marks))) return;
  let storedMarks = tr2.storedMarks;
  tr2.removeMark(whitespaceFrom, range.to, type), tr2.setStoredMarks(storedMarks), tr2.selection.empty && tr2.selection.from === range.to && tr2.removeStoredMark(type);
}
function isValidLinkStructure(tokens2) {
  return tokens2.length === 1 ? tokens2[0].isLink : tokens2.length === 3 && tokens2[1].isLink ? ["()", "[]"].includes(tokens2[0].value + tokens2[2].value) : !1;
}
function autolink(options) {
  return new Plugin({
    key: new PluginKey("autolink"),
    appendTransaction: (transactions, oldState, newState) => {
      let docChanges = transactions.some((transaction) => transaction.docChanged) && !oldState.doc.eq(newState.doc), preventAutolink = transactions.some((transaction) => transaction.getMeta("preventAutolink"));
      if (!docChanges || preventAutolink) return;
      let { tr: tr2 } = newState, transform = combineTransactionSteps(oldState.doc, [...transactions]);
      if (!transactions.some(isHistoryTransaction)) {
        let insertedRanges = [];
        transform.steps.forEach((step, index) => {
          if (!(step instanceof ReplaceStep) || !step.slice.size) return;
          let mapping = transform.mapping.slice(index + 1), from2 = mapping.map(step.from, 1), to = mapping.map(step.from + step.slice.size, -1);
          from2 < to && insertedRanges.push({
            from: from2,
            to
          });
        }), insertedRanges.sort((left, right) => right.to - left.to), insertedRanges.forEach((range) => unlinkTrailingWhitespace(tr2, range, options.type));
      }
      if (getChangedRanges(transform).forEach(({ newRange }) => {
        let nodesInChangedRanges = findChildrenInRange(newState.doc, newRange, (node) => node.isTextblock), textBlock, textBeforeWhitespace;
        if (nodesInChangedRanges.length > 1)
          textBlock = nodesInChangedRanges[0], textBeforeWhitespace = newState.doc.textBetween(textBlock.pos, textBlock.pos + textBlock.node.nodeSize, void 0, " ");
        else if (nodesInChangedRanges.length) {
          let endText = newState.doc.textBetween(newRange.from, newRange.to, " ", " ");
          if (!UNICODE_WHITESPACE_REGEX_END.test(endText)) return;
          textBlock = nodesInChangedRanges[0], textBeforeWhitespace = newState.doc.textBetween(textBlock.pos, newRange.to, void 0, " ");
        }
        if (textBlock && textBeforeWhitespace) {
          let wordsBeforeWhitespace = textBeforeWhitespace.split(UNICODE_WHITESPACE_REGEX).filter(Boolean);
          if (wordsBeforeWhitespace.length <= 0) return !1;
          let lastWordBeforeSpace = wordsBeforeWhitespace[wordsBeforeWhitespace.length - 1], lastWordAndBlockOffset = textBlock.pos + textBeforeWhitespace.lastIndexOf(lastWordBeforeSpace);
          if (!lastWordBeforeSpace) return !1;
          let linksBeforeSpace = tokenize(lastWordBeforeSpace).map((t2) => t2.toObject(options.defaultProtocol));
          if (!isValidLinkStructure(linksBeforeSpace)) return !1;
          linksBeforeSpace.filter((link) => link.isLink).map((link) => ({
            ...link,
            from: lastWordAndBlockOffset + link.start + 1,
            to: lastWordAndBlockOffset + link.end + 1
          })).filter((link) => newState.schema.marks.code ? !newState.doc.rangeHasMark(link.from, link.to, newState.schema.marks.code) : !0).filter((link) => options.validate(link.value)).filter((link) => options.shouldAutoLink(link.value)).forEach((link) => {
            getMarksBetween(link.from, link.to, newState.doc).some((item) => item.mark.type === options.type) || tr2.addMark(link.from, link.to, options.type.create({ href: link.href }));
          });
        }
      }), !!tr2.steps.length)
        return tr2;
    }
  });
}
function clickHandler(options) {
  return new Plugin({
    key: new PluginKey("handleClickLink"),
    props: { handleClick: (view, pos, event) => {
      if (event.button !== 0 || !view.editable) return !1;
      let link = null;
      if (event.target instanceof HTMLAnchorElement) link = event.target;
      else {
        let target = event.target;
        if (!target) return !1;
        let root2 = options.editor.view.dom;
        link = target.closest("a"), link && !root2.contains(link) && (link = null);
      }
      if (!link) return !1;
      let handled = !1;
      if (options.enableClickSelection && (handled = options.editor.commands.extendMarkRange(options.type.name)), options.openOnClick) {
        var _link$href, _link$target;
        let attrs = getAttributes(view.state, options.type.name), href = (_link$href = link.href) !== null && _link$href !== void 0 ? _link$href : attrs.href, target = (_link$target = link.target) !== null && _link$target !== void 0 ? _link$target : attrs.target;
        href && (window.open(href, target), handled = !0);
      }
      return handled;
    } }
  });
}
var MARKDOWN_LINK_INPUT_REGEX = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)$/, MARKDOWN_LINK_PASTE_REGEX = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)/g;
function isEscaped(text2, index) {
  let backslashes = 0;
  for (let position = index - 1; position >= 0 && text2[position] === "\\"; position -= 1) backslashes += 1;
  return backslashes % 2 === 1;
}
function isInsideCodeSpan(text2, matchIndex) {
  let openRunLength = 0, index = 0;
  for (; index < matchIndex; ) {
    if (text2[index] !== "`") {
      index += 1;
      continue;
    }
    if (openRunLength === 0 && isEscaped(text2, index)) {
      index += 1;
      continue;
    }
    let runLength = 0;
    for (; index < matchIndex && text2[index] === "`"; )
      runLength += 1, index += 1;
    openRunLength === 0 ? openRunLength = runLength : runLength === openRunLength && (openRunLength = 0);
  }
  return openRunLength > 0;
}
function isConvertibleLink(text2, match, isAllowedHref) {
  var _match$index, _match$index2;
  let [, linkText, href] = match;
  return (match.index ? text2[match.index - 1] : void 0) === "!" || isEscaped(text2, (_match$index = match.index) !== null && _match$index !== void 0 ? _match$index : 0) || isInsideCodeSpan(text2, (_match$index2 = match.index) !== null && _match$index2 !== void 0 ? _match$index2 : 0) ? !1 : !!linkText.trim() && isAllowedHref(href);
}
function toRuleMatch(match) {
  var _ref, _match$index3;
  let [linkSyntax, linkText, href, , straightQuotedTitle, curlyDoubleTitle, curlySingleTitle] = match, title = (_ref = straightQuotedTitle ?? curlyDoubleTitle) !== null && _ref !== void 0 ? _ref : curlySingleTitle;
  return {
    index: (_match$index3 = match.index) !== null && _match$index3 !== void 0 ? _match$index3 : 0,
    text: linkSyntax,
    replaceWith: linkText,
    data: {
      href,
      title: title || null,
      markdown: !0
    }
  };
}
function matchesOverlap(a, b) {
  return a.index < b.index + b.text.length && b.index < a.index + a.text.length;
}
function getMarkdownLinkAttributes(match) {
  var _match$data, _match$data$title, _match$data2;
  return {
    href: (_match$data = match.data) === null || _match$data === void 0 ? void 0 : _match$data.href,
    title: (_match$data$title = (_match$data2 = match.data) === null || _match$data2 === void 0 ? void 0 : _match$data2.title) !== null && _match$data$title !== void 0 ? _match$data$title : null
  };
}
function markdownLinkInputRule(config) {
  let rule = markInputRule({
    find: (text2) => {
      let match = MARKDOWN_LINK_INPUT_REGEX.exec(text2);
      return !match || !isConvertibleLink(text2, match, config.isAllowedHref) ? null : toRuleMatch(match);
    },
    type: config.type,
    getAttributes: getMarkdownLinkAttributes
  });
  return new InputRule({
    find: rule.find,
    handler: (props) => {
      let result = rule.handler(props);
      return result !== null && props.state.tr.steps.length && props.state.tr.setMeta("preventAutolink", !0), result;
    }
  });
}
function markdownLinkPasteRule(config) {
  let rule = markPasteRule({
    find: (text2) => {
      var _config$findPlainUrls, _config$findPlainUrls2;
      let markdownMatches = [];
      for (let match of text2.matchAll(MARKDOWN_LINK_PASTE_REGEX)) isConvertibleLink(text2, match, config.isAllowedHref) && markdownMatches.push(toRuleMatch(match));
      let plainUrlMatches = ((_config$findPlainUrls = (_config$findPlainUrls2 = config.findPlainUrls) === null || _config$findPlainUrls2 === void 0 ? void 0 : _config$findPlainUrls2.call(config, text2)) !== null && _config$findPlainUrls !== void 0 ? _config$findPlainUrls : []).filter((urlMatch) => !markdownMatches.some((markdownMatch) => matchesOverlap(markdownMatch, urlMatch)));
      return [...markdownMatches, ...plainUrlMatches];
    },
    type: config.type,
    getAttributes: getMarkdownLinkAttributes
  });
  return new PasteRule({
    find: rule.find,
    handler: (props) => {
      var _props$match$data;
      let result = rule.handler(props);
      return result !== null && props.state.tr.steps.length && (!((_props$match$data = props.match.data) === null || _props$match$data === void 0) && _props$match$data.markdown) && props.state.tr.setMeta("preventAutolink", !0), result;
    }
  });
}
function pasteHandler(options) {
  return new Plugin({
    key: new PluginKey("handlePasteLink"),
    props: { handlePaste: (view, _event, slice2) => {
      let { shouldAutoLink } = options, { state } = view, { selection } = state, { empty: empty2 } = selection;
      if (empty2) return !1;
      let textContent = "";
      slice2.content.forEach((node) => {
        textContent += node.textContent;
      });
      let link = find(textContent, { defaultProtocol: options.defaultProtocol }).find((item) => item.isLink && item.value === textContent);
      return !textContent || !link || shouldAutoLink !== void 0 && !shouldAutoLink(link.value) ? !1 : options.editor.commands.setMark(options.type, { href: link.href });
    } }
  });
}
function isAllowedUri(uri, protocols) {
  let allowedProtocols = [
    "http",
    "https",
    "ftp",
    "ftps",
    "mailto",
    "tel",
    "callto",
    "sms",
    "cid",
    "xmpp"
  ];
  return protocols && protocols.forEach((protocol) => {
    let nextProtocol = typeof protocol == "string" ? protocol : protocol.scheme;
    nextProtocol && allowedProtocols.push(nextProtocol);
  }), !uri || uri.replace(UNICODE_WHITESPACE_REGEX_GLOBAL, "").match(new RegExp(`^(?:(?:${allowedProtocols.map((protocol) => protocol.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")).join("|")}):|[^a-z]|[a-z0-9+.\\-]+(?:[^a-z+.\\-:]|$))`, "i"));
}
var Link = Mark2.create({
  name: "link",
  priority: 1e3,
  keepOnSplit: !1,
  exitable: !0,
  onCreate() {
    this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach((protocol) => {
      if (typeof protocol == "string") {
        registerCustomProtocol(protocol);
        return;
      }
      registerCustomProtocol(protocol.scheme, protocol.optionalSlashes);
    });
  },
  onDestroy() {
    reset();
  },
  inclusive() {
    return this.options.autolink;
  },
  addOptions() {
    return {
      openOnClick: !0,
      enableClickSelection: !1,
      linkOnPaste: !0,
      markdownLinks: !1,
      autolink: !0,
      protocols: [],
      defaultProtocol: "http",
      HTMLAttributes: {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
        class: null
      },
      isAllowedUri: (url, ctx) => !!isAllowedUri(url, ctx.protocols),
      validate: (url) => !!url,
      shouldAutoLink: (url) => {
        let hasProtocol = /^[a-z][a-z0-9+.-]*:\/\//i.test(url), hasMaybeProtocol = /^[a-z][a-z0-9+.-]*:/i.test(url);
        if (hasProtocol || hasMaybeProtocol && !url.includes("@")) return !0;
        let hostname = (url.includes("@") ? url.split("@").pop() : url).split(/[/?#:]/)[0];
        return !(/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || !/\./.test(hostname));
      }
    };
  },
  addAttributes() {
    var _this$options$HTMLAtt, _this$options$HTMLAtt2, _this$options$HTMLAtt3;
    return {
      href: {
        default: null,
        parseHTML(element) {
          return element.getAttribute("href");
        }
      },
      target: { default: (_this$options$HTMLAtt = this.options.HTMLAttributes.target) !== null && _this$options$HTMLAtt !== void 0 ? _this$options$HTMLAtt : null },
      rel: { default: (_this$options$HTMLAtt2 = this.options.HTMLAttributes.rel) !== null && _this$options$HTMLAtt2 !== void 0 ? _this$options$HTMLAtt2 : null },
      class: { default: (_this$options$HTMLAtt3 = this.options.HTMLAttributes.class) !== null && _this$options$HTMLAtt3 !== void 0 ? _this$options$HTMLAtt3 : null },
      title: { default: null }
    };
  },
  parseHTML() {
    return [{
      tag: "a[href]",
      getAttrs: (dom) => {
        let href = dom.getAttribute("href");
        return !href || !this.options.isAllowedUri(href, {
          defaultValidate: (url) => !!isAllowedUri(url, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? !1 : null;
      }
    }];
  },
  renderHTML({ HTMLAttributes }) {
    return this.options.isAllowedUri(HTMLAttributes.href, {
      defaultValidate: (href) => !!isAllowedUri(href, this.options.protocols),
      protocols: this.options.protocols,
      defaultProtocol: this.options.defaultProtocol
    }) ? [
      "a",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ] : [
      "a",
      mergeAttributes(this.options.HTMLAttributes, {
        ...HTMLAttributes,
        href: ""
      }),
      0
    ];
  },
  markdownTokenName: "link",
  parseMarkdown: (token, helpers) => helpers.applyMark("link", helpers.parseInline(token.tokens || []), {
    href: token.href,
    title: token.title || null
  }),
  renderMarkdown: (node, h3) => {
    var _node$attrs$href, _node$attrs, _node$attrs$title, _node$attrs2;
    let href = (_node$attrs$href = (_node$attrs = node.attrs) === null || _node$attrs === void 0 ? void 0 : _node$attrs.href) !== null && _node$attrs$href !== void 0 ? _node$attrs$href : "", title = (_node$attrs$title = (_node$attrs2 = node.attrs) === null || _node$attrs2 === void 0 ? void 0 : _node$attrs2.title) !== null && _node$attrs$title !== void 0 ? _node$attrs$title : "", text2 = h3.renderChildren(node);
    return title ? `[${text2}](${href} "${title}")` : `[${text2}](${href})`;
  },
  addCommands() {
    return {
      setLink: (attributes) => ({ chain }) => {
        let { href } = attributes;
        return this.options.isAllowedUri(href, {
          defaultValidate: (url) => !!isAllowedUri(url, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? chain().setMark(this.name, attributes).setMeta("preventAutolink", !0).run() : !1;
      },
      toggleLink: (attributes) => ({ chain }) => {
        let { href } = attributes || {};
        return href && !this.options.isAllowedUri(href, {
          defaultValidate: (url) => !!isAllowedUri(url, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? !1 : chain().toggleMark(this.name, attributes, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run();
      },
      unsetLink: () => ({ chain }) => chain().unsetMark(this.name, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run()
    };
  },
  addInputRules() {
    return this.options.markdownLinks ? [markdownLinkInputRule({
      type: this.type,
      isAllowedHref: (href) => this.options.isAllowedUri(href, {
        defaultValidate: (url) => !!isAllowedUri(url, this.options.protocols),
        protocols: this.options.protocols,
        defaultProtocol: this.options.defaultProtocol
      })
    })] : [];
  },
  addPasteRules() {
    let findPlainUrls = (text2) => {
      let foundLinks = [];
      if (text2) {
        let { protocols, defaultProtocol } = this.options;
        find(text2, { defaultProtocol }).filter((item) => item.isLink && this.options.isAllowedUri(item.value, {
          defaultValidate: (href) => !!isAllowedUri(href, protocols),
          protocols,
          defaultProtocol
        })).forEach((link) => {
          this.options.shouldAutoLink(link.value) && foundLinks.push({
            text: link.value,
            data: { href: link.href },
            index: link.start
          });
        });
      }
      return foundLinks;
    };
    return this.options.markdownLinks ? [markdownLinkPasteRule({
      type: this.type,
      isAllowedHref: (href) => this.options.isAllowedUri(href, {
        defaultValidate: (url) => !!isAllowedUri(url, this.options.protocols),
        protocols: this.options.protocols,
        defaultProtocol: this.options.defaultProtocol
      }),
      findPlainUrls
    })] : [markPasteRule({
      find: findPlainUrls,
      type: this.type,
      getAttributes: (match) => {
        var _match$data;
        return { href: (_match$data = match.data) === null || _match$data === void 0 ? void 0 : _match$data.href };
      }
    })];
  },
  addProseMirrorPlugins() {
    let plugins = [], { protocols, defaultProtocol } = this.options;
    return this.options.autolink && plugins.push(autolink({
      type: this.type,
      defaultProtocol: this.options.defaultProtocol,
      validate: (url) => this.options.isAllowedUri(url, {
        defaultValidate: (href) => !!isAllowedUri(href, protocols),
        protocols,
        defaultProtocol
      }),
      shouldAutoLink: this.options.shouldAutoLink
    })), plugins.push(clickHandler({
      type: this.type,
      editor: this.editor,
      openOnClick: this.options.openOnClick === "whenNotEditable" ? !0 : this.options.openOnClick,
      enableClickSelection: this.options.enableClickSelection
    })), this.options.linkOnPaste && plugins.push(pasteHandler({
      editor: this.editor,
      defaultProtocol: this.options.defaultProtocol,
      type: this.type,
      shouldAutoLink: this.options.shouldAutoLink
    })), plugins;
  }
});

// node_modules/@tiptap/extension-list/dist/index.js
var ListItemName$1 = "listItem", TextStyleName$1 = "textStyle", bulletListInputRegex = /^\s*([-+*])\s$/, BulletList = Node2.create({
  name: "bulletList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [{ tag: "ul" }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "ul",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ];
  },
  markdownTokenName: "list",
  parseMarkdown: (token, helpers) => token.type !== "list" || token.ordered ? [] : {
    type: "bulletList",
    content: token.items ? helpers.parseChildren(token.items) : []
  },
  renderMarkdown: (node, h3) => node.content ? h3.renderChildren(node.content, `
`) : "",
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleBulletList: () => ({ commands, chain }) => this.options.keepAttributes ? chain().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(ListItemName$1, this.editor.getAttributes(TextStyleName$1)).run() : commands.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-8": () => this.editor.commands.toggleBulletList() };
  },
  addInputRules() {
    let inputRule = wrappingInputRule({
      find: bulletListInputRegex,
      type: this.type
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (inputRule = wrappingInputRule({
      find: bulletListInputRegex,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: () => this.editor.getAttributes(TextStyleName$1),
      editor: this.editor
    })), [inputRule];
  }
}), getBranchingNestedListAtCursor = (state, itemName, wrapperNames) => {
  let { selection } = state;
  if (!selection.empty) return null;
  let { $from } = selection;
  if (!$from.parent.isTextblock || $from.parentOffset !== $from.parent.content.size) return null;
  let listItemDepth = -1;
  for (let depth = $from.depth; depth > 0; depth -= 1) if ($from.node(depth).type.name === itemName) {
    listItemDepth = depth;
    break;
  }
  if (listItemDepth < 0) return null;
  let listItem = $from.node(listItemDepth), indexInListItem = $from.index(listItemDepth);
  if (indexInListItem + 1 >= listItem.childCount) return null;
  let nextChild = listItem.child(indexInListItem + 1);
  if (!wrapperNames.includes(nextChild.type.name)) return null;
  let itemType = state.schema.nodes[itemName], hasBranching = !1;
  if (nextChild.forEach((child) => {
    child.type === itemType && child.childCount > 1 && (hasBranching = !0);
  }), !hasBranching) return null;
  let nodeAfter = state.doc.resolve($from.after()).nodeAfter;
  if (!nodeAfter || !wrapperNames.includes(nodeAfter.type.name)) return null;
  let items = [];
  return nodeAfter.forEach((child) => {
    items.push(child);
  }), items.length === 0 ? null : {
    listItemDepth,
    nestedList: nodeAfter,
    nestedListPos: $from.after(),
    insertPos: $from.after(listItemDepth),
    items
  };
}, hoistBranchingNestedList = (state, dispatch, itemName, wrapperNames) => {
  let context = getBranchingNestedListAtCursor(state, itemName, wrapperNames);
  if (!context) return !1;
  let { selection } = state, { nestedList, nestedListPos, insertPos, items } = context, tr2 = state.tr;
  tr2.delete(nestedListPos, nestedListPos + nestedList.nodeSize);
  let mappedInsertPos = tr2.mapping.map(insertPos);
  return tr2.insert(mappedInsertPos, Fragment.from(items)), tr2.setSelection(selection.map(tr2.doc, tr2.mapping)), dispatch && dispatch(tr2), !0;
}, handleDeleteBranchingNestedList = (editor2, itemName, wrapperNames) => hoistBranchingNestedList(editor2.state, editor2.view.dispatch, itemName, wrapperNames), createBranchingListDeleteKeymap = (itemName, wrapperNames) => Extension.create({
  name: `${itemName}BranchingDeleteKeymap`,
  priority: 101,
  addKeyboardShortcuts() {
    let handleDelete2 = () => handleDeleteBranchingNestedList(this.editor, itemName, wrapperNames);
    return {
      Delete: handleDelete2,
      "Mod-Delete": handleDelete2
    };
  }
}), ROMAN_NUMERALS = [
  [1e3, "m"],
  [900, "cm"],
  [500, "d"],
  [400, "cd"],
  [100, "c"],
  [90, "xc"],
  [50, "l"],
  [40, "xl"],
  [10, "x"],
  [9, "ix"],
  [5, "v"],
  [4, "iv"],
  [1, "i"]
], ALPHA_NUMERALS = "abcdefghijklmnopqrstuvwxyz", ORDERED_LIST_MARKER_PATTERN = String.raw`\d+|[ivxlcdmIVXLCDM]+|${"[a-zA-Z]{1,2}"}`;
function toRoman(num) {
  let remaining = num, result = "";
  for (let [value, numeral] of ROMAN_NUMERALS) for (; remaining >= value; )
    result += numeral, remaining -= value;
  return result;
}
function toRomanUpper(num) {
  return toRoman(num).toUpperCase();
}
function fromRoman(roman) {
  let lower = roman.toLowerCase(), index = 0, result = 0;
  for (; index < lower.length; ) {
    let matched = !1;
    for (let [value, numeral] of ROMAN_NUMERALS) if (lower.startsWith(numeral, index)) {
      result += value, index += numeral.length, matched = !0;
      break;
    }
    if (!matched) return 0;
  }
  return result;
}
function isValidRoman(marker) {
  if (!/^[ivxlcdmIVXLCDM]+$/.test(marker)) return !1;
  let value = fromRoman(marker);
  return value <= 0 ? !1 : (marker === marker.toLowerCase() ? toRoman(value) : toRomanUpper(value)) === marker;
}
function fromAlpha(marker) {
  let lower = marker.toLowerCase();
  if (lower.length === 1) return lower.charCodeAt(0) - 97 + 1;
  if (lower.length === 2) {
    let first2 = lower.charCodeAt(0) - 97, second = lower.charCodeAt(1) - 97;
    return (first2 + 1) * 26 + second + 1;
  }
  return 0;
}
function toRomanAlpha(num) {
  if (num <= 26) return ALPHA_NUMERALS[num - 1];
  let first2 = Math.floor((num - 1) / 26) - 1, second = (num - 1) % 26;
  return first2 < 0 ? ALPHA_NUMERALS[second] : ALPHA_NUMERALS[first2] + ALPHA_NUMERALS[second];
}
function detectMarkerType(marker) {
  if (!(!marker || /^\d+$/.test(marker))) {
    if (isValidRoman(marker)) return marker === marker.toLowerCase() ? "i" : "I";
    if (/^[a-z]{1,2}$/.test(marker)) return "a";
    if (/^[A-Z]{1,2}$/.test(marker)) return "A";
  }
}
function markerToStart(marker) {
  if (/^\d+$/.test(marker)) return parseInt(marker, 10);
  let type = detectMarkerType(marker);
  if (type === "i" || type === "I") return fromRoman(marker);
  if (type === "a" || type === "A") {
    let start2 = fromAlpha(marker);
    return start2 > 0 ? start2 : 1;
  }
  let parsed = parseInt(marker, 10);
  return Number.isNaN(parsed) ? 1 : parsed;
}
function startToMarker(type, start2) {
  if (type === "numeric") return String(start2);
  switch (type) {
    case "a":
      return toRomanAlpha(start2);
    case "A":
      return toRomanAlpha(start2).toUpperCase();
    case "i":
      return toRoman(start2);
    case "I":
      return toRomanUpper(start2);
    default:
      return String(start2);
  }
}
function areOrderedListMarkersSequential(markers) {
  var _detectMarkerType;
  if (markers.length === 0) return !1;
  let firstType = (_detectMarkerType = detectMarkerType(markers[0])) !== null && _detectMarkerType !== void 0 ? _detectMarkerType : "numeric", firstStart = markerToStart(markers[0]);
  if (firstStart < 1) return !1;
  for (let i = 0; i < markers.length; i++) {
    let expected = startToMarker(firstType, firstStart + i);
    if (markers[i] !== expected) return !1;
  }
  return !0;
}
function parseListMarker(marker) {
  return {
    type: detectMarkerType(marker),
    start: markerToStart(marker)
  };
}
function buildOrderedListAttrsFromMarker(marker) {
  let { type, start: start2 } = parseListMarker(marker), attrs = {};
  return type && (attrs.type = type), start2 !== 1 && (attrs.start = start2), attrs;
}
function getListMarker(type, index, separator = ". ") {
  let position = index + 1;
  if (!type || type === "1") return `${position}${separator}`;
  switch (type) {
    case "a":
      return `${toRomanAlpha(position)}${separator}`;
    case "A":
      return `${toRomanAlpha(position).toUpperCase()}${separator}`;
    case "i":
      return `${toRoman(position)}${separator}`;
    case "I":
      return `${toRomanUpper(position)}${separator}`;
    default:
      return `${position}${separator}`;
  }
}
function ensureLeadingParagraph(content) {
  return !content[0] || content[0].type === "paragraph" ? content : [{
    type: "paragraph",
    content: []
  }, ...content];
}
function hasEmptyLeadingParagraph(node) {
  var _node$content, _first$content;
  let first2 = (_node$content = node.content) === null || _node$content === void 0 ? void 0 : _node$content[0];
  return first2?.type === "paragraph" && !(!((_first$content = first2.content) === null || _first$content === void 0) && _first$content.length);
}
var EMPTY_ITEM_TEXT = "&nbsp;", TOP_LEVEL = 1, isNested = (ctx) => {
  var _ctx$level;
  return ((_ctx$level = ctx?.level) !== null && _ctx$level !== void 0 ? _ctx$level : TOP_LEVEL) > TOP_LEVEL;
};
function isSameLineOrderedListToken(token) {
  var _token$tokens, _token$tokens2;
  let nestedToken = (_token$tokens = token.tokens) === null || _token$tokens === void 0 ? void 0 : _token$tokens[0];
  return !!(token.text && ((_token$tokens2 = token.tokens) === null || _token$tokens2 === void 0 ? void 0 : _token$tokens2.length) === 1 && nestedToken?.type === "list" && nestedToken.ordered && nestedToken.raw === token.text);
}
function parseSameLineOrderedListText(text2, helpers) {
  return helpers.tokenizeInline ? helpers.parseInline(helpers.tokenizeInline(text2)) : helpers.parseInline([{
    type: "text",
    raw: text2,
    text: text2
  }]);
}
var ListItem = Node2.create({
  name: "listItem",
  addOptions() {
    return {
      HTMLAttributes: {},
      bulletListTypeName: "bulletList",
      orderedListTypeName: "orderedList"
    };
  },
  content: "paragraph block*",
  defining: !0,
  parseHTML() {
    return [{ tag: "li" }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "li",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ];
  },
  markdownTokenName: "list_item",
  parseMarkdown: (token, helpers) => {
    var _helpers$parseBlockCh;
    if (token.type !== "list_item") return [];
    let parseBlockChildren = (_helpers$parseBlockCh = helpers.parseBlockChildren) !== null && _helpers$parseBlockCh !== void 0 ? _helpers$parseBlockCh : helpers.parseChildren, content = [];
    if (token.tokens && token.tokens.length > 0) {
      if (isSameLineOrderedListToken(token)) return {
        type: "listItem",
        content: [{
          type: "paragraph",
          content: parseSameLineOrderedListText(token.text || "", helpers)
        }]
      };
      let [firstToken, ...remainingTokens] = token.tokens;
      if (firstToken.type === "heading") {
        var _firstToken$tokens;
        return {
          type: "listItem",
          content: [{
            type: "paragraph",
            content: helpers.parseInline((_firstToken$tokens = firstToken.tokens) !== null && _firstToken$tokens !== void 0 ? _firstToken$tokens : [])
          }, ...remainingTokens.length > 0 ? parseBlockChildren(remainingTokens) : []]
        };
      }
      if (token.tokens.some((t2) => t2.type === "paragraph")) content = parseBlockChildren(token.tokens);
      else if (firstToken.type === "text" && firstToken.tokens && firstToken.tokens.length > 0) {
        if (content = [{
          type: "paragraph",
          content: helpers.parseInline(firstToken.tokens)
        }], token.tokens.length > 1) {
          let additionalContent = parseBlockChildren(token.tokens.slice(1));
          content.push(...additionalContent);
        }
      } else content = parseBlockChildren(token.tokens);
    }
    return content.length === 0 && (content = [{
      type: "paragraph",
      content: []
    }]), {
      type: "listItem",
      content: ensureLeadingParagraph(content)
    };
  },
  renderMarkdown: (node, h3, ctx) => {
    let getPrefix = (context) => {
      if (context.parentType === "bulletList") return "- ";
      if (context.parentType === "orderedList") {
        var _context$meta, _context$meta2;
        let start2 = ((_context$meta = context.meta) === null || _context$meta === void 0 || (_context$meta = _context$meta.parentAttrs) === null || _context$meta === void 0 ? void 0 : _context$meta.start) || 1;
        return getListMarker((_context$meta2 = context.meta) === null || _context$meta2 === void 0 || (_context$meta2 = _context$meta2.parentAttrs) === null || _context$meta2 === void 0 ? void 0 : _context$meta2.type, start2 - 1 + (context.index || 0), ". ");
      }
      return "- ";
    }, output = renderNestedMarkdownContent(node, h3, getPrefix, ctx, { alignNestedToPrefix: ctx?.parentType === "orderedList" });
    if (!hasEmptyLeadingParagraph(node) || !isNested(ctx)) return output;
    let prefix2 = getPrefix(ctx);
    return `${prefix2}${EMPTY_ITEM_TEXT}${output.slice(prefix2.length)}`;
  },
  addExtensions() {
    return [createBranchingListDeleteKeymap(this.name, [this.options.bulletListTypeName, this.options.orderedListTypeName])];
  },
  addKeyboardShortcuts() {
    return {
      Enter: () => this.editor.commands.splitListItem(this.name),
      Tab: () => this.editor.commands.sinkListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
  }
}), findListItemPos = (typeOrName, state) => {
  let { $from } = state.selection, nodeType = getNodeType(typeOrName, state.schema), currentNode = null, currentDepth = $from.depth, currentPos = $from.pos, targetDepth = null;
  for (; currentDepth > 0 && targetDepth === null; )
    currentNode = $from.node(currentDepth), currentNode.type === nodeType ? targetDepth = currentDepth : (currentDepth -= 1, currentPos -= 1);
  return targetDepth === null ? null : {
    $pos: state.doc.resolve(currentPos),
    depth: targetDepth
  };
}, getNextListDepth = (typeOrName, state) => {
  let listItemPos = findListItemPos(typeOrName, state);
  if (!listItemPos) return !1;
  let [, depth] = getNodeAtPosition(state, typeOrName, listItemPos.$pos.pos + 4);
  return depth;
}, hasListBefore = (editorState, name, parentListTypes) => {
  let { $anchor } = editorState.selection, previousNodePos = Math.max(0, $anchor.pos - 2), previousNode = editorState.doc.resolve(previousNodePos).node();
  return !(!previousNode || !parentListTypes.includes(previousNode.type.name));
}, handleBackspace2 = (editor2, name, parentListTypes) => {
  if (editor2.commands.undoInputRule()) return !0;
  if (editor2.state.selection.from !== editor2.state.selection.to) return !1;
  if (!isNodeActive(editor2.state, name) && hasListBefore(editor2.state, name, parentListTypes)) {
    let { $anchor } = editor2.state.selection, $listPos = editor2.state.doc.resolve($anchor.before() - 1), listDescendants = [];
    $listPos.node().descendants((node, pos) => {
      node.type.name === name && listDescendants.push({
        node,
        pos
      });
    });
    let lastItem = listDescendants.at(-1);
    if (!lastItem) return !1;
    let $lastItemPos = editor2.state.doc.resolve($listPos.start() + lastItem.pos + 1);
    return editor2.chain().command(({ tr: tr2 }) => {
      let target = $lastItemPos.end();
      return tr2.delete($anchor.before(), $anchor.after()).insert(target, $anchor.parent), tr2.setSelection(TextSelection.create(tr2.doc, target + 1)), !0;
    }).command(({ state, dispatch }) => (joinTextblockBackward(state, dispatch), !0)).run();
  }
  if (!isNodeActive(editor2.state, name) || !isAtStartOfNode(editor2.state)) return !1;
  let { $from } = editor2.state.selection, itemDepth = $from.depth - 1;
  return $from.node(itemDepth).type !== editor2.schema.nodes[name] || $from.index(itemDepth) !== 0 ? !1 : editor2.chain().liftListItem(name).run();
}, nextListIsDeeper = (typeOrName, state) => {
  let listDepth = getNextListDepth(typeOrName, state), listItemPos = findListItemPos(typeOrName, state);
  return !listItemPos || !listDepth ? !1 : listDepth > listItemPos.depth;
}, nextListIsHigher = (typeOrName, state) => {
  let listDepth = getNextListDepth(typeOrName, state), listItemPos = findListItemPos(typeOrName, state);
  return !listItemPos || !listDepth ? !1 : listDepth < listItemPos.depth;
}, handleDelete = (editor2, name) => !isNodeActive(editor2.state, name) || !isAtEndOfNode(editor2.state, name) || !editor2.state.selection.empty ? !1 : nextListIsDeeper(name, editor2.state) ? editor2.chain().focus(editor2.state.selection.from + 4).lift(name).joinBackward().run() : nextListIsHigher(name, editor2.state) ? editor2.commands.command(({ state, dispatch }) => joinTextblockForward(state, dispatch)) : editor2.commands.joinItemForward(), handleTab = (editor2, name, parentListTypes) => {
  let { state } = editor2, { selection } = state;
  if (!selection.empty) return !1;
  let { $from } = selection;
  if ($from.parentOffset !== 0 || !$from.parent.isTextblock || isNodeActive(state, name)) return !1;
  let previous = getPreviousBlockSibling($from);
  if (!previous || !parentListTypes.includes(previous.type.name)) return !1;
  let lastItem = previous.lastChild;
  if (!lastItem || lastItem.type.name !== name) return !1;
  let block = $from.parent;
  if (!lastItem.canReplace(lastItem.childCount, lastItem.childCount, Fragment.from(block))) return !1;
  let blockStart = $from.before(), blockEnd = $from.after(), insideLastItemEnd = blockStart - 2;
  return editor2.commands.command(({ tr: tr2, dispatch }) => (dispatch && (tr2.delete(blockStart, blockEnd).insert(insideLastItemEnd, Fragment.from(block)), tr2.setSelection(TextSelection.create(tr2.doc, insideLastItemEnd + 1)), tr2.scrollIntoView()), !0));
};
var ListKeymap = Extension.create({
  name: "listKeymap",
  addOptions() {
    return { listTypes: [{
      itemName: "listItem",
      wrapperNames: ["bulletList", "orderedList"]
    }, {
      itemName: "taskItem",
      wrapperNames: ["taskList"]
    }] };
  },
  addKeyboardShortcuts() {
    return {
      Delete: ({ editor: editor2 }) => {
        let handled = !1;
        return this.options.listTypes.forEach(({ itemName }) => {
          editor2.state.schema.nodes[itemName] !== void 0 && handleDelete(editor2, itemName) && (handled = !0);
        }), handled;
      },
      "Mod-Delete": ({ editor: editor2 }) => {
        let handled = !1;
        return this.options.listTypes.forEach(({ itemName }) => {
          editor2.state.schema.nodes[itemName] !== void 0 && handleDelete(editor2, itemName) && (handled = !0);
        }), handled;
      },
      Backspace: ({ editor: editor2 }) => {
        let handled = !1;
        return this.options.listTypes.forEach(({ itemName, wrapperNames }) => {
          editor2.state.schema.nodes[itemName] !== void 0 && handleBackspace2(editor2, itemName, wrapperNames) && (handled = !0);
        }), handled;
      },
      "Mod-Backspace": ({ editor: editor2 }) => {
        let handled = !1;
        return this.options.listTypes.forEach(({ itemName, wrapperNames }) => {
          editor2.state.schema.nodes[itemName] !== void 0 && handleBackspace2(editor2, itemName, wrapperNames) && (handled = !0);
        }), handled;
      },
      Tab: ({ editor: editor2 }) => {
        for (let { itemName, wrapperNames } of this.options.listTypes)
          if (editor2.state.schema.nodes[itemName] !== void 0 && handleTab(editor2, itemName, wrapperNames))
            return !0;
        return !1;
      }
    };
  }
}), ORDERED_LIST_ITEM_REGEX = new RegExp(`^(\\s*)(${ORDERED_LIST_MARKER_PATTERN})([.)])\\s+(.*)$`), INDENTED_LINE_REGEX = /^\s/, PARAGRAPH_INTERRUPTERS = {
  heading: /^#{1,6}(?:\s|$)/,
  bulletItem: /^[-+*]\s+/,
  codeFence: /^(?:```|~~~)/,
  blockMath: /^\$\$/,
  thematicBreak: /^(?:(?:-[ \t]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})$/
};
function isOrderedListMarkerLine(line) {
  return ORDERED_LIST_ITEM_REGEX.test(line.trimStart());
}
function isBlockContentLine(line) {
  let trimmedLine = line.trimStart();
  return PARAGRAPH_INTERRUPTERS.bulletItem.test(trimmedLine) || isOrderedListMarkerLine(trimmedLine) || PARAGRAPH_INTERRUPTERS.heading.test(trimmedLine) || PARAGRAPH_INTERRUPTERS.thematicBreak.test(trimmedLine) && !trimmedLine.startsWith("-") || /^>\s?/.test(trimmedLine) || PARAGRAPH_INTERRUPTERS.codeFence.test(trimmedLine) || PARAGRAPH_INTERRUPTERS.blockMath.test(trimmedLine);
}
function interruptsLazyContinuation(line) {
  return Object.values(PARAGRAPH_INTERRUPTERS).some((pattern) => pattern.test(line));
}
function splitItemContent(contentLines) {
  let paragraphLines = [], blockLines = [], reachedBlockBoundary = !1;
  return contentLines.forEach((line) => {
    if (reachedBlockBoundary) {
      blockLines.push(line);
      return;
    }
    if (line.trim() === "") {
      reachedBlockBoundary = !0, blockLines.push(line);
      return;
    }
    if (paragraphLines.length > 0 && isBlockContentLine(line)) {
      reachedBlockBoundary = !0, blockLines.push(line);
      return;
    }
    paragraphLines.push(line);
  }), {
    paragraphLines,
    blockLines
  };
}
function collectOrderedListItems(lines) {
  let listItems = [], currentLineIndex = 0, consumed = 0;
  for (; currentLineIndex < lines.length; ) {
    let line = lines[currentLineIndex], match = line.match(ORDERED_LIST_ITEM_REGEX);
    if (!match) break;
    let [, indent, marker, _separator, content] = match, indentLevel = indent.length, number = parseInt(marker, 10), markerType = isNaN(number) ? detectMarkerType(marker) : void 0, itemNumber = isNaN(number) ? markerToStart(marker) : number, itemContentLines = [content], nextLineIndex = currentLineIndex + 1, itemLines = [line], sawBlankLine = !1;
    for (; nextLineIndex < lines.length; ) {
      let nextLine = lines[nextLineIndex];
      if (nextLine.match(ORDERED_LIST_ITEM_REGEX)) break;
      if (nextLine.trim() === "")
        itemLines.push(nextLine), itemContentLines.push(""), sawBlankLine = !0, nextLineIndex += 1;
      else if (nextLine.match(INDENTED_LINE_REGEX)) {
        let leadingWhitespace = nextLine.length - nextLine.trimStart().length, contentIndent = indentLevel + marker.length + 1;
        itemLines.push(nextLine), itemContentLines.push(nextLine.slice(Math.min(leadingWhitespace, contentIndent))), nextLineIndex += 1;
      } else {
        if (sawBlankLine || interruptsLazyContinuation(nextLine)) break;
        itemLines.push(nextLine), itemContentLines.push(nextLine), nextLineIndex += 1;
      }
    }
    listItems.push({
      indent: indentLevel,
      number: itemNumber,
      type: markerType,
      content: itemContentLines.join(`
`).trim(),
      contentLines: itemContentLines,
      raw: itemLines.join(`
`)
    }), consumed = nextLineIndex, currentLineIndex = nextLineIndex;
  }
  return [listItems, consumed];
}
var PLAIN_TEXT_ORDERED_LIST_LINE_REGEX = new RegExp(`^(${ORDERED_LIST_MARKER_PATTERN})([.)])\\s+(.+)$`);
function parsePlainTextOrderedListPaste(text2) {
  let lines = text2.split(`
`).filter((l3) => l3.trim().length > 0);
  if (lines.length === 0) return null;
  let parsedItems = [];
  for (let line of lines) {
    let match = line.trim().match(PLAIN_TEXT_ORDERED_LIST_LINE_REGEX);
    if (!match) return null;
    parsedItems.push({
      marker: match[1],
      content: match[3]
    });
  }
  return areOrderedListMarkersSequential(parsedItems.map((item) => item.marker)) ? {
    type: "orderedList",
    attrs: buildOrderedListAttrsFromMarker(parsedItems[0].marker),
    content: parsedItems.map((item) => ({
      type: "listItem",
      content: [{
        type: "paragraph",
        content: [{
          type: "text",
          text: item.content
        }]
      }]
    }))
  } : null;
}
function buildNestedStructure(items, baseIndent, lexer) {
  let result = [], currentIndex = 0;
  for (; currentIndex < items.length; ) {
    let item = items[currentIndex];
    if (item.indent === baseIndent) {
      let { paragraphLines, blockLines } = splitItemContent(item.contentLines), mainText = paragraphLines.join(`
`).trim(), tokens2 = [];
      mainText && tokens2.push({
        type: "paragraph",
        raw: mainText,
        tokens: lexer.inlineTokens(mainText)
      });
      let additionalContent = blockLines.join(`
`).trim();
      if (additionalContent) {
        let blockTokens = lexer.blockTokens(additionalContent);
        tokens2.push(...blockTokens);
      }
      let lookAheadIndex = currentIndex + 1, nestedItems = [];
      for (; lookAheadIndex < items.length && items[lookAheadIndex].indent > baseIndent; )
        nestedItems.push(items[lookAheadIndex]), lookAheadIndex += 1;
      if (nestedItems.length > 0) {
        let nestedListItems = buildNestedStructure(nestedItems, Math.min(...nestedItems.map((nestedItem) => nestedItem.indent)), lexer);
        tokens2.push({
          type: "list",
          ordered: !0,
          start: nestedItems[0].number,
          typeMarker: nestedItems[0].type,
          items: nestedListItems,
          raw: nestedItems.map((nestedItem) => nestedItem.raw).join(`
`)
        });
      }
      result.push({
        type: "list_item",
        raw: item.raw,
        tokens: tokens2
      }), currentIndex = lookAheadIndex;
    } else currentIndex += 1;
  }
  return result;
}
function parseListItems(items, helpers) {
  return items.map((item) => {
    if (item.type !== "list_item") return helpers.parseChildren([item])[0];
    let content = [];
    return item.tokens && item.tokens.length > 0 && item.tokens.forEach((itemToken) => {
      if (itemToken.type === "paragraph" || itemToken.type === "list" || itemToken.type === "blockquote" || itemToken.type === "code") content.push(...helpers.parseChildren([itemToken]));
      else if (itemToken.type === "text" && itemToken.tokens) {
        let inlineContent = helpers.parseChildren([itemToken]);
        content.push({
          type: "paragraph",
          content: inlineContent
        });
      } else {
        let parsed = helpers.parseChildren([itemToken]);
        parsed.length > 0 && content.push(...parsed);
      }
    }), {
      type: "listItem",
      content
    };
  });
}
var ORDERED_LIST_SCAN_WINDOW = 64;
function takeLines(source, max) {
  let lines = [], start2 = 0;
  for (; lines.length < max; ) {
    let lineEnd = source.indexOf(`
`, start2);
    if (lineEnd === -1)
      return lines.push(source.slice(start2)), lines;
    lines.push(source.slice(start2, lineEnd)), start2 = lineEnd + 1;
  }
  return lines;
}
function collectOrderedListItemsFromSource(source) {
  let firstLineEnd = source.indexOf(`
`), firstLine = firstLineEnd === -1 ? source : source.slice(0, firstLineEnd);
  if (!ORDERED_LIST_ITEM_REGEX.test(firstLine)) return [
    [],
    0,
    []
  ];
  let windowSize = ORDERED_LIST_SCAN_WINDOW, lines = takeLines(source, windowSize), collected = collectOrderedListItems(lines);
  for (; collected[1] === lines.length && lines.length === windowSize; )
    windowSize *= 2, lines = takeLines(source, windowSize), collected = collectOrderedListItems(lines);
  return [
    collected[0],
    collected[1],
    lines
  ];
}
var ListItemName = "listItem", TextStyleName = "textStyle", orderedListInputRegex = /^(\d+)\.\s$/;
function cssListStyleTypeToHtmlType(style2) {
  let match = style2.match(/list-style-type\s*:\s*([^;]+)/i);
  if (!match) return null;
  switch (match[1].trim().toLowerCase()) {
    case "upper-roman":
      return "I";
    case "lower-roman":
      return "i";
    case "upper-alpha":
    case "upper-latin":
      return "A";
    case "lower-alpha":
    case "lower-latin":
      return "a";
    default:
      return null;
  }
}
var OrderedList = Node2.create({
  name: "orderedList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  addAttributes() {
    return {
      start: {
        default: 1,
        parseHTML: (element) => element.hasAttribute("start") ? parseInt(element.getAttribute("start") || "", 10) : 1
      },
      type: {
        default: null,
        parseHTML: (element) => {
          let htmlType = element.getAttribute("type");
          if (htmlType) return htmlType;
          let style2 = element.getAttribute("style");
          if (style2) {
            let mappedFromOl = cssListStyleTypeToHtmlType(style2);
            if (mappedFromOl) return mappedFromOl;
          }
          let firstLi = element.querySelector("li");
          if (firstLi) {
            let liStyle = firstLi.getAttribute("style");
            if (liStyle) {
              let mappedFromLi = cssListStyleTypeToHtmlType(liStyle);
              if (mappedFromLi) return mappedFromLi;
            }
          }
          return null;
        }
      }
    };
  },
  parseHTML() {
    return [{ tag: "ol" }];
  },
  renderHTML({ HTMLAttributes }) {
    let { start: start2, type, ...attributesWithoutType } = HTMLAttributes, attrs = mergeAttributes(this.options.HTMLAttributes, attributesWithoutType);
    return start2 !== 1 && (attrs.start = start2), type && type !== "1" && (attrs.type = type), [
      "ol",
      attrs,
      0
    ];
  },
  markdownTokenName: "list",
  parseMarkdown: (token, helpers) => {
    if (token.type !== "list" || !token.ordered) return [];
    let startValue = token.start || 1, typeValue = token.typeMarker, content = token.items ? parseListItems(token.items, helpers) : [], attrs = {};
    return startValue !== 1 && (attrs.start = startValue), typeValue && (attrs.type = typeValue), Object.keys(attrs).length > 0 ? {
      type: "orderedList",
      attrs,
      content
    } : {
      type: "orderedList",
      content
    };
  },
  renderMarkdown: (node, h3) => node.content ? h3.renderChildren(node.content, `
`) : "",
  markdownTokenizer: {
    name: "orderedList",
    level: "block",
    start: () => -1,
    tokenize: (src, _tokens, lexer) => {
      var _listItems$, _listItems$2;
      let [listItems, consumed, lines] = collectOrderedListItemsFromSource(src);
      if (listItems.length === 0) return;
      let items = buildNestedStructure(listItems, listItems[0].indent, lexer);
      if (items.length !== 0)
        return {
          type: "list",
          ordered: !0,
          start: ((_listItems$ = listItems[0]) === null || _listItems$ === void 0 ? void 0 : _listItems$.number) || 1,
          typeMarker: (_listItems$2 = listItems[0]) === null || _listItems$2 === void 0 ? void 0 : _listItems$2.type,
          items,
          raw: lines.slice(0, consumed).join(`
`)
        };
    }
  },
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleOrderedList: () => ({ commands, chain }) => this.options.keepAttributes ? chain().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(ListItemName, this.editor.getAttributes(TextStyleName)).run() : commands.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-7": () => this.editor.commands.toggleOrderedList() };
  },
  addProseMirrorPlugins() {
    return [new Plugin({ props: { handlePaste: (view, event) => {
      var _event$clipboardData, _event$clipboardData2;
      let html = (_event$clipboardData = event.clipboardData) === null || _event$clipboardData === void 0 ? void 0 : _event$clipboardData.getData("text/html");
      if (html?.trim()) return !1;
      let text2 = (_event$clipboardData2 = event.clipboardData) === null || _event$clipboardData2 === void 0 ? void 0 : _event$clipboardData2.getData("text/plain");
      if (!text2) return !1;
      let orderedListContent = parsePlainTextOrderedListPaste(text2);
      if (!orderedListContent) return !1;
      try {
        let orderedListNode = view.state.schema.nodeFromJSON(orderedListContent), tr2 = view.state.tr.replaceSelectionWith(orderedListNode);
        return view.dispatch(tr2), !0;
      } catch {
        return !1;
      }
    } } })];
  },
  addInputRules() {
    let joinPredicate = (match, node) => (!node.attrs.type || node.attrs.type === "1") && node.childCount + node.attrs.start === +match[1], inputRule = wrappingInputRule({
      find: orderedListInputRegex,
      type: this.type,
      getAttributes: (match) => ({ start: +match[1] }),
      joinPredicate
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (inputRule = wrappingInputRule({
      find: orderedListInputRegex,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: (match) => ({
        start: +match[1],
        ...this.editor.getAttributes(TextStyleName)
      }),
      joinPredicate,
      editor: this.editor
    })), [inputRule];
  }
}), inputRegex2 = /^\s*(\[([( |x])?\])\s$/, visuallyHiddenStyle = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0", getCheckboxLabel = (node, checked, a11y) => {
  var _a11y$checkboxLabel;
  return (a11y == null || (_a11y$checkboxLabel = a11y.checkboxLabel) === null || _a11y$checkboxLabel === void 0 ? void 0 : _a11y$checkboxLabel.call(a11y, node, checked)) || `Task item checkbox for ${node.textContent || "empty task item"}`;
}, TaskItem = Node2.create({
  name: "taskItem",
  addOptions() {
    return {
      nested: !1,
      HTMLAttributes: {},
      taskListTypeName: "taskList",
      a11y: void 0
    };
  },
  content() {
    return this.options.nested ? "paragraph block*" : "paragraph+";
  },
  defining: !0,
  addAttributes() {
    return { checked: {
      default: !1,
      keepOnSplit: !1,
      parseHTML: (element) => {
        let dataChecked = element.getAttribute("data-checked");
        return dataChecked === "" || dataChecked === "true";
      },
      renderHTML: (attributes) => ({ "data-checked": attributes.checked })
    } };
  },
  parseHTML() {
    return [{
      tag: `li[data-type="${this.name}"]`,
      priority: 51,
      contentElement: (element) => {
        var _element$querySelecto;
        return (_element$querySelecto = element.querySelector("div")) !== null && _element$querySelecto !== void 0 ? _element$querySelecto : element;
      }
    }];
  },
  renderHTML({ node, HTMLAttributes }) {
    return [
      "li",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { "data-type": this.name }),
      [
        "label",
        ["input", {
          type: "checkbox",
          checked: node.attrs.checked ? "checked" : null
        }],
        ["span"]
      ],
      ["div", 0]
    ];
  },
  parseMarkdown: (token, h3) => {
    let content = [];
    if (token.tokens && token.tokens.length > 0 ? content.push(h3.createNode("paragraph", {}, h3.parseInline(token.tokens))) : token.text ? content.push(h3.createNode("paragraph", {}, [h3.createNode("text", { text: token.text })])) : content.push(h3.createNode("paragraph", {}, [])), token.nestedTokens && token.nestedTokens.length > 0) {
      let nestedContent = h3.parseChildren(token.nestedTokens);
      content.push(...nestedContent);
    }
    return h3.createNode("taskItem", { checked: token.checked || !1 }, content);
  },
  renderMarkdown: (node, h3) => {
    var _node$attrs;
    let prefix2 = `- [${!((_node$attrs = node.attrs) === null || _node$attrs === void 0) && _node$attrs.checked ? "x" : " "}] `;
    return renderNestedMarkdownContent(node, h3, prefix2, void 0, { indentMainContent: !0 });
  },
  addExtensions() {
    return this.options.nested ? [createBranchingListDeleteKeymap(this.name, [this.options.taskListTypeName])] : [];
  },
  addKeyboardShortcuts() {
    let shortcuts = {
      Enter: () => this.editor.commands.splitListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
    return this.options.nested ? {
      ...shortcuts,
      Tab: () => this.editor.commands.sinkListItem(this.name)
    } : shortcuts;
  },
  addNodeView() {
    return ({ node, HTMLAttributes, getPos, editor: editor2 }) => {
      let listItem = document.createElement("li"), checkboxWrapper = document.createElement("label"), checkboxStyler = document.createElement("span"), checkbox = document.createElement("input"), content = document.createElement("div");
      checkboxStyler.style.cssText = visuallyHiddenStyle;
      let updateA11Y = (currentNode) => {
        let label = getCheckboxLabel(currentNode, currentNode.attrs.checked, this.options.a11y);
        checkbox.setAttribute("aria-label", label), checkboxStyler.textContent = label;
      };
      updateA11Y(node), checkboxWrapper.contentEditable = "false", checkbox.type = "checkbox", checkbox.addEventListener("mousedown", (event) => event.preventDefault()), checkbox.addEventListener("change", (event) => {
        if (!editor2.isEditable && !this.options.onReadOnlyChecked) {
          checkbox.checked = !checkbox.checked;
          return;
        }
        let { checked } = event.target;
        editor2.isEditable && typeof getPos == "function" && editor2.chain().focus(void 0, { scrollIntoView: !1 }).command(({ tr: tr2 }) => {
          let position = getPos();
          if (typeof position != "number") return !1;
          let currentNode = tr2.doc.nodeAt(position);
          return tr2.setNodeMarkup(position, void 0, {
            ...currentNode?.attrs,
            checked
          }), !0;
        }).run(), !editor2.isEditable && this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(node, checked) || (checkbox.checked = !checkbox.checked));
      }), Object.entries(this.options.HTMLAttributes).forEach(([key4, value]) => {
        listItem.setAttribute(key4, value);
      }), listItem.dataset.checked = node.attrs.checked, checkbox.checked = node.attrs.checked, checkboxWrapper.append(checkbox, checkboxStyler), listItem.append(checkboxWrapper, content), Object.entries(HTMLAttributes).forEach(([key4, value]) => {
        listItem.setAttribute(key4, value);
      });
      let prevRenderedAttributeKeys = new Set(Object.keys(HTMLAttributes));
      return {
        dom: listItem,
        contentDOM: content,
        update: (updatedNode) => {
          if (updatedNode.type !== this.type) return !1;
          listItem.dataset.checked = updatedNode.attrs.checked, checkbox.checked = updatedNode.attrs.checked, updateA11Y(updatedNode);
          let extensionAttributes = editor2.extensionManager.attributes, newHTMLAttributes = getRenderedAttributes(updatedNode, extensionAttributes), newKeys = new Set(Object.keys(newHTMLAttributes)), staticAttrs = this.options.HTMLAttributes;
          return prevRenderedAttributeKeys.forEach((key4) => {
            newKeys.has(key4) || (key4 in staticAttrs ? listItem.setAttribute(key4, staticAttrs[key4]) : listItem.removeAttribute(key4));
          }), Object.entries(newHTMLAttributes).forEach(([key4, value]) => {
            value == null ? key4 in staticAttrs ? listItem.setAttribute(key4, staticAttrs[key4]) : listItem.removeAttribute(key4) : listItem.setAttribute(key4, value);
          }), prevRenderedAttributeKeys = newKeys, !0;
        }
      };
    };
  },
  addInputRules() {
    return [wrappingInputRule({
      find: inputRegex2,
      type: this.type,
      getAttributes: (match) => ({ checked: match[match.length - 1] === "x" })
    })];
  }
}), TaskList = Node2.create({
  name: "taskList",
  addOptions() {
    return {
      itemTypeName: "taskItem",
      HTMLAttributes: {}
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [{
      tag: `ul[data-type="${this.name}"]`,
      priority: 51
    }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "ul",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { "data-type": this.name }),
      0
    ];
  },
  parseMarkdown: (token, h3) => h3.createNode("taskList", {}, h3.parseChildren(token.items || [])),
  renderMarkdown: (node, h3) => node.content ? h3.renderChildren(node.content, `
`) : "",
  markdownTokenizer: {
    name: "taskList",
    level: "block",
    start(src) {
      var _src$match;
      let index = (_src$match = src.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)) === null || _src$match === void 0 ? void 0 : _src$match.index;
      return index !== void 0 ? index : -1;
    },
    tokenize(src, tokens2, lexer) {
      let parseTaskListContent = (content) => {
        let nestedResult = parseIndentedBlocks(content, {
          itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
          extractItemData: (match) => ({
            indentLevel: match[1].length,
            mainContent: match[4],
            checked: match[3].toLowerCase() === "x"
          }),
          createToken: (data, nestedTokens) => ({
            type: "taskItem",
            raw: "",
            mainContent: data.mainContent,
            indentLevel: data.indentLevel,
            checked: data.checked,
            text: data.mainContent,
            tokens: lexer.inlineTokens(data.mainContent),
            nestedTokens
          }),
          customNestedParser: parseTaskListContent
        }, lexer);
        if (nestedResult) {
          let taskListToken = {
            type: "taskList",
            raw: nestedResult.raw,
            items: nestedResult.items
          }, remainder = content.slice(nestedResult.raw.length);
          return remainder.trim() ? [taskListToken, ...lexer.blockTokens(remainder)] : [taskListToken];
        }
        return lexer.blockTokens(content);
      }, result = parseIndentedBlocks(src, {
        itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
        extractItemData: (match) => ({
          indentLevel: match[1].length,
          mainContent: match[4],
          checked: match[3].toLowerCase() === "x"
        }),
        createToken: (data, nestedTokens) => ({
          type: "taskItem",
          raw: "",
          mainContent: data.mainContent,
          indentLevel: data.indentLevel,
          checked: data.checked,
          text: data.mainContent,
          tokens: lexer.inlineTokens(data.mainContent),
          nestedTokens
        }),
        customNestedParser: parseTaskListContent
      }, lexer);
      if (result)
        return {
          type: "taskList",
          raw: result.raw,
          items: result.items
        };
    }
  },
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleTaskList: () => ({ commands }) => commands.toggleList(this.name, this.options.itemTypeName) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-9": () => this.editor.commands.toggleTaskList() };
  }
}), ListKit = Extension.create({
  name: "listKit",
  addExtensions() {
    let extensions = [];
    return this.options.bulletList !== !1 && extensions.push(BulletList.configure(this.options.bulletList)), this.options.listItem !== !1 && extensions.push(ListItem.configure(this.options.listItem)), this.options.listKeymap !== !1 && extensions.push(ListKeymap.configure(this.options.listKeymap)), this.options.orderedList !== !1 && extensions.push(OrderedList.configure(this.options.orderedList)), this.options.taskItem !== !1 && extensions.push(TaskItem.configure(this.options.taskItem)), this.options.taskList !== !1 && extensions.push(TaskList.configure(this.options.taskList)), extensions;
  }
});

// node_modules/@tiptap/extension-paragraph/dist/index.js
var EMPTY_PARAGRAPH_MARKDOWN = "&nbsp;", NBSP_CHAR = "\xA0", Paragraph = Node2.create({
  name: "paragraph",
  priority: 1e3,
  addOptions() {
    return { HTMLAttributes: {} };
  },
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p" }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "p",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ];
  },
  parseMarkdown: (token, helpers) => {
    let tokens2 = token.tokens || [];
    if (tokens2.length === 1 && tokens2[0].type === "image") return helpers.parseChildren([tokens2[0]]);
    let content = helpers.parseInline(tokens2);
    return tokens2.length === 1 && tokens2[0].type === "text" && (tokens2[0].raw === EMPTY_PARAGRAPH_MARKDOWN || tokens2[0].text === EMPTY_PARAGRAPH_MARKDOWN || tokens2[0].raw === NBSP_CHAR || tokens2[0].text === NBSP_CHAR) && content.length === 1 && content[0].type === "text" && (content[0].text === EMPTY_PARAGRAPH_MARKDOWN || content[0].text === NBSP_CHAR) ? helpers.createNode("paragraph", void 0, []) : helpers.createNode("paragraph", void 0, content);
  },
  renderMarkdown: (node, h3, ctx) => {
    if (!node) return "";
    let content = Array.isArray(node.content) ? node.content : [];
    if (content.length === 0) {
      var _ctx$previousNode, _ctx$previousNode2;
      let previousContent = Array.isArray(ctx == null || (_ctx$previousNode = ctx.previousNode) === null || _ctx$previousNode === void 0 ? void 0 : _ctx$previousNode.content) ? ctx.previousNode.content : [];
      return (ctx == null || (_ctx$previousNode2 = ctx.previousNode) === null || _ctx$previousNode2 === void 0 ? void 0 : _ctx$previousNode2.type) === "paragraph" && previousContent.length === 0 ? EMPTY_PARAGRAPH_MARKDOWN : "";
    }
    return h3.renderChildren(content);
  },
  addCommands() {
    return { setParagraph: () => ({ commands }) => commands.setNode(this.name) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Alt-0": () => this.editor.commands.setParagraph() };
  }
});

// node_modules/@tiptap/extension-strike/dist/index.js
var inputRegex3 = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, pasteRegex = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, Strike = Mark2.create({
  name: "strike",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "s" },
      { tag: "del" },
      { tag: "strike" },
      {
        style: "text-decoration",
        consuming: !1,
        getAttrs: (style2) => style2.includes("line-through") ? {} : !1
      }
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "s",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ];
  },
  markdownTokenName: "del",
  parseMarkdown: (token, helpers) => helpers.applyMark("strike", helpers.parseInline(token.tokens || [])),
  renderMarkdown: (node, h3) => `~~${h3.renderChildren(node)}~~`,
  addCommands() {
    return {
      setStrike: () => ({ commands }) => commands.setMark(this.name),
      toggleStrike: () => ({ commands }) => commands.toggleMark(this.name),
      unsetStrike: () => ({ commands }) => commands.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-s": () => this.editor.commands.toggleStrike() };
  },
  addInputRules() {
    return [markInputRule({
      find: inputRegex3,
      type: this.type
    })];
  },
  addPasteRules() {
    return [markPasteRule({
      find: pasteRegex,
      type: this.type
    })];
  }
});

// node_modules/@tiptap/extension-text/dist/index.js
var Text2 = Node2.create({
  name: "text",
  group: "inline",
  parseMarkdown: (token) => ({
    type: "text",
    text: token.text || ""
  }),
  renderMarkdown: (node) => node.text || ""
});

// node_modules/@tiptap/extension-underline/dist/index.js
var Underline = Mark2.create({
  name: "underline",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [{ tag: "u" }, {
      style: "text-decoration",
      consuming: !1,
      getAttrs: (style2) => style2.includes("underline") ? {} : !1
    }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "u",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0
    ];
  },
  parseMarkdown(token, helpers) {
    return helpers.applyMark(this.name || "underline", helpers.parseInline(token.tokens || []));
  },
  renderMarkdown(node, helpers) {
    return `<u>${helpers.renderChildren(node)}</u>`;
  },
  markdownTokenizer: {
    name: "underline",
    level: "inline",
    start(src) {
      return src.toLowerCase().indexOf("<u>");
    },
    tokenize(src, _tokens, lexer) {
      if (!/^<u>/i.test(src)) return;
      let delimiters = /\\[\s\S]|`+|<\/u>/gi;
      delimiters.lastIndex = 3;
      let match = delimiters.exec(src);
      for (; match; ) {
        if (match[0].startsWith("`")) {
          let codeSpan2 = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/.exec(src.slice(match.index));
          codeSpan2 && (delimiters.lastIndex = match.index + codeSpan2[0].length);
        } else if (!match[0].startsWith("\\")) {
          let text2 = src.slice(3, match.index);
          return text2 ? {
            type: "underline",
            raw: src.slice(0, delimiters.lastIndex),
            text: text2,
            tokens: lexer.inlineTokens(text2)
          } : void 0;
        }
        match = delimiters.exec(src);
      }
    }
  },
  addCommands() {
    return {
      setUnderline: () => ({ commands }) => commands.setMark(this.name),
      toggleUnderline: () => ({ commands }) => commands.toggleMark(this.name),
      unsetUnderline: () => ({ commands }) => commands.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-u": () => this.editor.commands.toggleUnderline(),
      "Mod-U": () => this.editor.commands.toggleUnderline()
    };
  }
});

// node_modules/prosemirror-dropcursor/dist/index.js
function dropCursor(options = {}) {
  return new Plugin({
    view(editorView) {
      return new DropCursorView(editorView, options);
    }
  });
}
var DropCursorView = class {
  constructor(editorView, options) {
    var _a;
    this.editorView = editorView, this.cursorPos = null, this.element = null, this.timeout = -1, this.lastDragEvent = null, this.width = (_a = options.width) !== null && _a !== void 0 ? _a : 1, this.color = options.color === !1 ? void 0 : options.color || "black", this.class = options.class, this.handlers = ["dragover", "dragend", "drop", "dragleave"].map((name) => {
      let handler = (e) => {
        this[name](e);
      };
      return editorView.dom.addEventListener(name, handler), { name, handler };
    });
  }
  destroy() {
    this.setCursor(null), this.handlers.forEach(({ name, handler }) => this.editorView.dom.removeEventListener(name, handler));
  }
  update(editorView, prevState) {
    if (this.cursorPos != null && prevState.doc != editorView.state.doc)
      if (this.lastDragEvent) {
        let target = this.computeTarget(this.lastDragEvent);
        target == this.cursorPos ? this.updateOverlay() : this.setCursor(target);
      } else
        this.updateOverlay();
  }
  setCursor(pos) {
    pos != this.cursorPos && (this.cursorPos = pos, pos == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay());
  }
  updateOverlay() {
    let $pos = this.editorView.state.doc.resolve(this.cursorPos), isBlock = !$pos.parent.inlineContent, rect, editorDOM = this.editorView.dom, editorRect = editorDOM.getBoundingClientRect(), scaleX = editorRect.width / editorDOM.offsetWidth, scaleY = editorRect.height / editorDOM.offsetHeight;
    if (isBlock) {
      let before = $pos.nodeBefore, after = $pos.nodeAfter;
      if (before || after) {
        let node = this.editorView.nodeDOM(this.cursorPos - (before ? before.nodeSize : 0));
        if (node) {
          let nodeRect = node.getBoundingClientRect(), top = before ? nodeRect.bottom : nodeRect.top;
          before && after && (top = (top + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
          let halfWidth = this.width / 2 * scaleY;
          rect = { left: nodeRect.left, right: nodeRect.right, top: top - halfWidth, bottom: top + halfWidth };
        }
      }
    }
    if (!rect) {
      let coords = this.editorView.coordsAtPos(this.cursorPos), halfWidth = this.width / 2 * scaleX;
      rect = { left: coords.left - halfWidth, right: coords.left + halfWidth, top: coords.top, bottom: coords.bottom };
    }
    let parent = this.editorView.dom.offsetParent;
    this.element || (this.element = parent.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", isBlock), this.element.classList.toggle("prosemirror-dropcursor-inline", !isBlock);
    let parentLeft, parentTop;
    if (!parent || parent == document.body && getComputedStyle(parent).position == "static")
      parentLeft = -pageXOffset, parentTop = -pageYOffset;
    else {
      let rect2 = parent.getBoundingClientRect(), parentScaleX = rect2.width / parent.offsetWidth, parentScaleY = rect2.height / parent.offsetHeight;
      parentLeft = rect2.left - parent.scrollLeft * parentScaleX, parentTop = rect2.top - parent.scrollTop * parentScaleY;
    }
    this.element.style.left = (rect.left - parentLeft) / scaleX + "px", this.element.style.top = (rect.top - parentTop) / scaleY + "px", this.element.style.width = (rect.right - rect.left) / scaleX + "px", this.element.style.height = (rect.bottom - rect.top) / scaleY + "px";
  }
  scheduleRemoval(timeout) {
    clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), timeout);
  }
  computeTarget(event) {
    let pos = this.editorView.posAtCoords({ left: event.clientX, top: event.clientY }), node = pos && pos.inside >= 0 && this.editorView.state.doc.nodeAt(pos.inside), disableDropCursor = node && node.type.spec.disableDropCursor, disabled = typeof disableDropCursor == "function" ? disableDropCursor(this.editorView, pos, event) : disableDropCursor;
    if (!pos || disabled)
      return null;
    let target = pos.pos;
    if (this.editorView.dragging && this.editorView.dragging.slice) {
      let point = dropPoint(this.editorView.state.doc, target, this.editorView.dragging.slice);
      point != null && (target = point);
    }
    return target;
  }
  dragover(event) {
    if (!this.editorView.editable)
      return;
    this.lastDragEvent = event;
    let target = this.computeTarget(event);
    target != null && (this.setCursor(target), this.scheduleRemoval(5e3));
  }
  dragend() {
    this.scheduleRemoval(20);
  }
  drop() {
    this.scheduleRemoval(20);
  }
  dragleave(event) {
    this.editorView.dom.contains(event.relatedTarget) || this.setCursor(null);
  }
};

// node_modules/prosemirror-gapcursor/dist/index.js
var GapCursor = class _GapCursor extends Selection {
  /**
  Create a gap cursor.
  */
  constructor($pos) {
    super($pos, $pos);
  }
  map(doc3, mapping) {
    let $pos = doc3.resolve(mapping.map(this.head));
    return _GapCursor.valid($pos) ? new _GapCursor($pos) : Selection.near($pos);
  }
  content() {
    return Slice.empty;
  }
  eq(other) {
    return other instanceof _GapCursor && other.head == this.head;
  }
  toJSON() {
    return { type: "gapcursor", pos: this.head };
  }
  /**
  @internal
  */
  static fromJSON(doc3, json) {
    if (typeof json.pos != "number")
      throw new RangeError("Invalid input for GapCursor.fromJSON");
    return new _GapCursor(doc3.resolve(json.pos));
  }
  /**
  @internal
  */
  getBookmark() {
    return new GapBookmark(this.anchor);
  }
  /**
  @internal
  */
  static valid($pos) {
    let parent = $pos.parent;
    if (parent.inlineContent || !closedBefore($pos) || !closedAfter($pos))
      return !1;
    let override = parent.type.spec.allowGapCursor;
    if (override != null)
      return override;
    let deflt = parent.contentMatchAt($pos.index()).defaultType;
    return deflt && deflt.isTextblock;
  }
  /**
  @internal
  */
  static findGapCursorFrom($pos, dir, mustMove = !1) {
    search: for (; ; ) {
      if (!mustMove && _GapCursor.valid($pos))
        return $pos;
      let pos = $pos.pos, next = null;
      for (let d = $pos.depth; ; d--) {
        let parent = $pos.node(d);
        if (dir > 0 ? $pos.indexAfter(d) < parent.childCount : $pos.index(d) > 0) {
          next = parent.child(dir > 0 ? $pos.indexAfter(d) : $pos.index(d) - 1);
          break;
        } else if (d == 0)
          return null;
        pos += dir;
        let $cur = $pos.doc.resolve(pos);
        if (_GapCursor.valid($cur))
          return $cur;
      }
      for (; ; ) {
        let inside = dir > 0 ? next.firstChild : next.lastChild;
        if (!inside) {
          if (next.isAtom && !next.isText && !NodeSelection.isSelectable(next)) {
            $pos = $pos.doc.resolve(pos + next.nodeSize * dir), mustMove = !1;
            continue search;
          }
          break;
        }
        next = inside, pos += dir;
        let $cur = $pos.doc.resolve(pos);
        if (_GapCursor.valid($cur))
          return $cur;
      }
      return null;
    }
  }
};
GapCursor.prototype.visible = !1;
GapCursor.findFrom = GapCursor.findGapCursorFrom;
Selection.jsonID("gapcursor", GapCursor);
var GapBookmark = class _GapBookmark {
  constructor(pos) {
    this.pos = pos;
  }
  map(mapping) {
    return new _GapBookmark(mapping.map(this.pos));
  }
  resolve(doc3) {
    let $pos = doc3.resolve(this.pos);
    return GapCursor.valid($pos) ? new GapCursor($pos) : Selection.near($pos);
  }
};
function needsGap(type) {
  return type.isAtom || type.spec.isolating || type.spec.createGapCursor;
}
function closedBefore($pos) {
  for (let d = $pos.depth; d >= 0; d--) {
    let index = $pos.index(d), parent = $pos.node(d);
    if (index == 0) {
      if (parent.type.spec.isolating)
        return !0;
      continue;
    }
    for (let before = parent.child(index - 1); ; before = before.lastChild) {
      if (before.childCount == 0 && !before.inlineContent || needsGap(before.type))
        return !0;
      if (before.inlineContent)
        return !1;
    }
  }
  return !0;
}
function closedAfter($pos) {
  for (let d = $pos.depth; d >= 0; d--) {
    let index = $pos.indexAfter(d), parent = $pos.node(d);
    if (index == parent.childCount) {
      if (parent.type.spec.isolating)
        return !0;
      continue;
    }
    for (let after = parent.child(index); ; after = after.firstChild) {
      if (after.childCount == 0 && !after.inlineContent || needsGap(after.type))
        return !0;
      if (after.inlineContent)
        return !1;
    }
  }
  return !0;
}
function gapCursor() {
  return new Plugin({
    props: {
      decorations: drawGapCursor,
      createSelectionBetween(_view, $anchor, $head) {
        return $anchor.pos == $head.pos && GapCursor.valid($head) ? new GapCursor($head) : null;
      },
      handleClick,
      handleKeyDown,
      handleDOMEvents: { beforeinput }
    }
  });
}
var handleKeyDown = keydownHandler({
  ArrowLeft: arrow("horiz", -1),
  ArrowRight: arrow("horiz", 1),
  ArrowUp: arrow("vert", -1),
  ArrowDown: arrow("vert", 1)
});
function arrow(axis, dir) {
  let dirStr = axis == "vert" ? dir > 0 ? "down" : "up" : dir > 0 ? "right" : "left";
  return function(state, dispatch, view) {
    let sel = state.selection, $start = dir > 0 ? sel.$to : sel.$from, mustMove = sel.empty;
    if (sel instanceof TextSelection) {
      if (!view.endOfTextblock(dirStr) || $start.depth == 0)
        return !1;
      mustMove = !1, $start = state.doc.resolve(dir > 0 ? $start.after() : $start.before());
    }
    let $found = GapCursor.findGapCursorFrom($start, dir, mustMove);
    return $found ? (dispatch && dispatch(state.tr.setSelection(new GapCursor($found))), !0) : !1;
  };
}
function handleClick(view, pos, event) {
  if (!view || !view.editable)
    return !1;
  let $pos = view.state.doc.resolve(pos);
  if (!GapCursor.valid($pos))
    return !1;
  let clickPos = view.posAtCoords({ left: event.clientX, top: event.clientY });
  return clickPos && clickPos.inside > -1 && NodeSelection.isSelectable(view.state.doc.nodeAt(clickPos.inside)) ? !1 : (view.dispatch(view.state.tr.setSelection(new GapCursor($pos))), !0);
}
function beforeinput(view, event) {
  if (event.inputType != "insertCompositionText" || !(view.state.selection instanceof GapCursor))
    return !1;
  let { $from } = view.state.selection, insert = $from.parent.contentMatchAt($from.index()).findWrapping(view.state.schema.nodes.text);
  if (!insert)
    return !1;
  let frag = Fragment.empty;
  for (let i = insert.length - 1; i >= 0; i--)
    frag = Fragment.from(insert[i].createAndFill(null, frag));
  let tr2 = view.state.tr.replace($from.pos, $from.pos, new Slice(frag, 0, 0));
  return tr2.setSelection(TextSelection.near(tr2.doc.resolve($from.pos + 1))), view.dispatch(tr2), !1;
}
function drawGapCursor(state) {
  if (!(state.selection instanceof GapCursor))
    return null;
  let node = document.createElement("div");
  return node.className = "ProseMirror-gapcursor", DecorationSet.create(state.doc, [Decoration.widget(state.selection.head, node, { key: "gapcursor" })]);
}

// node_modules/@tiptap/extensions/dist/index.js
var CharacterCount = Extension.create({
  name: "characterCount",
  addOptions() {
    return {
      limit: null,
      autoTrim: !0,
      mode: "textSize",
      textCounter: (text2) => text2.length,
      wordCounter: (text2) => text2.split(" ").filter((word) => word !== "").length
    };
  },
  addStorage() {
    return {
      characters: () => 0,
      words: () => 0
    };
  },
  onBeforeCreate() {
    this.storage.characters = (options) => {
      let node = options?.node || this.editor.state.doc;
      if ((options?.mode || this.options.mode) === "textSize") {
        let text2 = node.textBetween(0, node.content.size, void 0, " ");
        return this.options.textCounter(text2);
      }
      return node.nodeSize;
    }, this.storage.words = (options) => {
      let node = options?.node || this.editor.state.doc, text2 = node.textBetween(0, node.content.size, " ", " ");
      return this.options.wordCounter(text2);
    };
  },
  addProseMirrorPlugins() {
    let initialEvaluationDone = !1;
    return [new Plugin({
      key: new PluginKey("characterCount"),
      appendTransaction: (transactions, oldState, newState) => {
        if (initialEvaluationDone) return;
        let limit = this.options.limit, autoTrim = this.options.autoTrim;
        if (limit == null || limit === 0 || autoTrim === !1) {
          initialEvaluationDone = !0;
          return;
        }
        let initialContentSize = this.storage.characters({ node: newState.doc });
        if (initialContentSize > limit) {
          let over = initialContentSize - limit, from2 = 0, to = over;
          console.warn(`[CharacterCount] Initial content exceeded limit of ${limit} characters. Content was automatically trimmed.`);
          let tr2 = newState.tr.deleteRange(from2, to);
          return initialEvaluationDone = !0, tr2;
        }
        initialEvaluationDone = !0;
      },
      filterTransaction: (transaction, state) => {
        let limit = this.options.limit;
        if (!transaction.docChanged || limit === 0 || limit === null || limit === void 0) return !0;
        let oldSize = this.storage.characters({ node: state.doc }), newSize = this.storage.characters({ node: transaction.doc });
        if (newSize <= limit || oldSize > limit && newSize > limit && newSize <= oldSize) return !0;
        if (oldSize > limit && newSize > limit && newSize > oldSize || !transaction.getMeta("paste")) return !1;
        let pos = transaction.selection.$head.pos, from2 = pos - (newSize - limit), to = pos;
        return transaction.deleteRange(from2, to), !(this.storage.characters({ node: transaction.doc }) > limit);
      }
    })];
  }
}), Dropcursor = Extension.create({
  name: "dropCursor",
  addOptions() {
    return {
      color: "currentColor",
      width: 1,
      class: void 0
    };
  },
  addProseMirrorPlugins() {
    return [dropCursor(this.options)];
  }
}), Focus = Extension.create({
  name: "focus",
  addOptions() {
    return {
      className: "has-focus",
      mode: "all"
    };
  },
  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey("focus"),
      props: { decorations: ({ doc: doc3, selection }) => {
        let { isEditable, isFocused } = this.editor, { anchor } = selection, decorations = [];
        if (!isEditable || !isFocused) return DecorationSet.create(doc3, []);
        let maxLevels = 0;
        this.options.mode === "deepest" && doc3.descendants((node, pos) => {
          if (!node.isText) {
            if (!(anchor >= pos && anchor <= pos + node.nodeSize - 1)) return !1;
            maxLevels += 1;
          }
        });
        let currentLevel = 0;
        return doc3.descendants((node, pos) => {
          if (node.isText || !(anchor >= pos && anchor <= pos + node.nodeSize - 1)) return !1;
          if (currentLevel += 1, this.options.mode === "deepest" && maxLevels - currentLevel > 0 || this.options.mode === "shallowest" && currentLevel > 1) return this.options.mode === "deepest";
          decorations.push(Decoration.node(pos, pos + node.nodeSize, { class: this.options.className }));
        }), DecorationSet.create(doc3, decorations);
      } }
    })];
  }
}), Gapcursor = Extension.create({
  name: "gapCursor",
  addProseMirrorPlugins() {
    return [gapCursor()];
  },
  extendNodeSchema(extension) {
    var _callOrReturn;
    let context = {
      name: extension.name,
      options: extension.options,
      storage: extension.storage
    };
    return { allowGapCursor: (_callOrReturn = callOrReturn(getExtensionField(extension, "allowGapCursor", context))) !== null && _callOrReturn !== void 0 ? _callOrReturn : null };
  }
}), DEFAULT_DATA_ATTRIBUTE = "placeholder", PLUGIN_KEY = new PluginKey("tiptap__placeholder");
function createPlaceholderDecoration(options) {
  let { editor: editor2, placeholder, dataAttribute, pos, node, isEmptyDoc, hasAnchor, classes: { emptyNode, emptyEditor } } = options, classes = [emptyNode];
  return isEmptyDoc && classes.push(emptyEditor), Decoration.node(pos, pos + node.nodeSize, {
    class: classes.join(" "),
    [dataAttribute]: typeof placeholder == "function" ? placeholder({
      editor: editor2,
      node,
      pos,
      hasAnchor
    }) : placeholder
  });
}
function resolveEmptyNodeClass(emptyNodeClass, props) {
  return typeof emptyNodeClass == "function" ? emptyNodeClass(props) : emptyNodeClass;
}
function scanRangeForDecorations({ editor: editor2, options, dataAttribute, doc: doc3, selection, from: from2, to }) {
  let { anchor } = selection, decorations = [], isEmptyDoc = editor2.isEmpty;
  return doc3.nodesBetween(from2, to, (node, pos) => {
    let hasAnchor = anchor >= pos && anchor <= pos + node.nodeSize, isEmpty = !node.isLeaf && isNodeEmpty(node);
    return node.type.isTextblock && (hasAnchor || !options.showOnlyCurrent) && isEmpty && decorations.push(createPlaceholderDecoration({
      editor: editor2,
      isEmptyDoc,
      dataAttribute,
      hasAnchor,
      placeholder: options.placeholder,
      classes: {
        emptyEditor: options.emptyEditorClass,
        emptyNode: resolveEmptyNodeClass(options.emptyNodeClass, {
          editor: editor2,
          node,
          pos,
          hasAnchor
        })
      },
      node,
      pos
    })), options.includeChildren;
  }), decorations;
}
function buildPlaceholderDecorations({ editor: editor2, options, dataAttribute, doc: doc3, selection }) {
  if (!(editor2.isEditable || !options.showOnlyWhenEditable)) return null;
  let { anchor } = selection, decorations = [], isEmptyDoc = editor2.isEmpty;
  if (options.showOnlyCurrent && !options.includeChildren) {
    let resolved = doc3.resolve(anchor), node = resolved.depth > 0 ? resolved.node(1) : resolved.nodeAfter, nodeStart = resolved.depth > 0 ? resolved.before(1) : anchor;
    if (node && node.type.isTextblock && isNodeEmpty(node)) {
      let hasAnchor = anchor >= nodeStart && anchor <= nodeStart + node.nodeSize;
      decorations.push(createPlaceholderDecoration({
        editor: editor2,
        isEmptyDoc,
        dataAttribute,
        hasAnchor,
        placeholder: options.placeholder,
        classes: {
          emptyEditor: options.emptyEditorClass,
          emptyNode: resolveEmptyNodeClass(options.emptyNodeClass, {
            editor: editor2,
            node,
            pos: nodeStart,
            hasAnchor
          })
        },
        node,
        pos: nodeStart
      }));
    }
  } else decorations.push(...scanRangeForDecorations({
    editor: editor2,
    options,
    dataAttribute,
    doc: doc3,
    selection,
    from: 0,
    to: doc3.content.size
  }));
  return DecorationSet.create(doc3, decorations);
}
function resolveTopLevelRange(doc3, pos) {
  let resolved = doc3.resolve(pos);
  if (resolved.depth === 0) {
    var _resolved$nodeAfter;
    let node = (_resolved$nodeAfter = resolved.nodeAfter) !== null && _resolved$nodeAfter !== void 0 ? _resolved$nodeAfter : resolved.nodeBefore;
    if (!node) return {
      from: pos,
      to: pos
    };
    let nodePos = resolved.nodeAfter ? pos : pos - node.nodeSize;
    return {
      from: nodePos,
      to: nodePos + node.nodeSize
    };
  }
  let topLevelPos = resolved.before(1);
  return {
    from: topLevelPos,
    to: topLevelPos + resolved.node(1).nodeSize
  };
}
function toContentRelativeRange(doc3, range) {
  return {
    from: Math.max(0, range.from),
    to: Math.min(doc3.content.size, range.to)
  };
}
function getTopLevelBlocksInRange(doc3, from2, to) {
  let ranges = [];
  return doc3.forEach((node, offset) => {
    let nodeStart = offset, nodeEnd = nodeStart + node.nodeSize, absNodeStart = nodeStart + 1, absNodeEnd = nodeEnd + 1;
    absNodeStart < to && absNodeEnd > from2 && ranges.push({
      from: nodeStart,
      to: nodeEnd
    });
  }), ranges;
}
function mergeRanges(ranges) {
  if (ranges.length === 0) return [];
  let sorted = [...ranges].sort((a, b) => a.from - b.from), merged = [{ ...sorted[0] }];
  for (let i = 1; i < sorted.length; i += 1) {
    let last = merged[merged.length - 1], current = sorted[i];
    current.from <= last.to ? last.to = Math.max(last.to, current.to) : merged.push({ ...current });
  }
  return merged;
}
function collectBlocksForChange(doc3, change) {
  let ranges = getTopLevelBlocksInRange(doc3, change.from, change.to);
  return ranges.push(toContentRelativeRange(doc3, resolveTopLevelRange(doc3, change.from))), change.to > change.from ? ranges.push(toContentRelativeRange(doc3, resolveTopLevelRange(doc3, Math.min(change.to, doc3.content.size + 1) - 1))) : change.from < doc3.content.size + 1 && ranges.push(toContentRelativeRange(doc3, resolveTopLevelRange(doc3, Math.min(change.from + 1, doc3.content.size)))), ranges;
}
function collectRescanRanges(tr2, oldState, newState) {
  let ranges = [];
  if (tr2.docChanged) {
    let changes = getChangedRanges(tr2);
    for (let change of changes) ranges.push(...collectBlocksForChange(newState.doc, change.newRange));
  }
  return tr2.selectionSet && (ranges.push(toContentRelativeRange(newState.doc, resolveTopLevelRange(newState.doc, tr2.mapping.map(oldState.selection.anchor)))), ranges.push(toContentRelativeRange(newState.doc, resolveTopLevelRange(newState.doc, newState.selection.anchor)))), mergeRanges(ranges);
}
function clampRange(from2, to, doc3) {
  let clampedFrom = Math.max(0, Math.min(from2, doc3.content.size));
  return {
    from: clampedFrom,
    to: Math.max(clampedFrom, Math.min(to, doc3.content.size))
  };
}
function updateDecorationsInRanges({ decorations, ranges, editor: editor2, options, dataAttribute, doc: doc3, selection }) {
  let next = decorations;
  for (let range of ranges) {
    let { from: from2, to } = clampRange(range.from, range.to, doc3), existing = next.find(from2, to).filter((decoration) => decoration.from >= from2 && decoration.to <= to);
    existing.length && (next = next.remove(existing));
    let newDecos = scanRangeForDecorations({
      editor: editor2,
      options,
      dataAttribute,
      doc: doc3,
      selection,
      from: from2,
      to
    });
    newDecos.length && (next = next.add(doc3, newDecos));
  }
  return next;
}
function createPlaceholderStateField({ editor: editor2, options, dataAttribute }) {
  return {
    init(_config, state) {
      let decorations = buildPlaceholderDecorations({
        editor: editor2,
        options,
        dataAttribute,
        doc: state.doc,
        selection: state.selection
      });
      return decorations ?? DecorationSet.empty;
    },
    apply(tr2, prev, oldState, newState) {
      return !tr2.docChanged && !tr2.selectionSet ? prev : updateDecorationsInRanges({
        decorations: prev.map(tr2.mapping, tr2.doc),
        ranges: collectRescanRanges(tr2, oldState, newState),
        editor: editor2,
        options,
        dataAttribute,
        doc: newState.doc,
        selection: newState.selection
      });
    }
  };
}
function preparePlaceholderAttribute(attr) {
  return attr.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "").replace(/^[0-9-]+/, "").replace(/^-+/, "").toLowerCase();
}
function createPlaceholderPlugin({ editor: editor2, options }) {
  let dataAttribute = options.dataAttribute ? `data-${preparePlaceholderAttribute(options.dataAttribute)}` : `data-${DEFAULT_DATA_ATTRIBUTE}`, useResolvedPath = options.showOnlyCurrent && !options.includeChildren;
  return new Plugin({
    key: PLUGIN_KEY,
    ...useResolvedPath ? {} : { state: createPlaceholderStateField({
      editor: editor2,
      options,
      dataAttribute
    }) },
    props: { decorations: useResolvedPath ? ({ doc: doc3, selection }) => buildPlaceholderDecorations({
      editor: editor2,
      options,
      dataAttribute,
      doc: doc3,
      selection
    }) : (state) => {
      var _PLUGIN_KEY$getState;
      return options.showOnlyWhenEditable && !editor2.isEditable ? DecorationSet.empty : (_PLUGIN_KEY$getState = PLUGIN_KEY.getState(state)) !== null && _PLUGIN_KEY$getState !== void 0 ? _PLUGIN_KEY$getState : DecorationSet.empty;
    } }
  });
}
var Placeholder = Extension.create({
  name: "placeholder",
  addOptions() {
    return {
      emptyEditorClass: "is-editor-empty",
      emptyNodeClass: "is-empty",
      dataAttribute: DEFAULT_DATA_ATTRIBUTE,
      placeholder: "Write something \u2026",
      showOnlyWhenEditable: !0,
      showOnlyCurrent: !0,
      includeChildren: !1
    };
  },
  addProseMirrorPlugins() {
    return [createPlaceholderPlugin({
      editor: this.editor,
      options: this.options
    })];
  }
});
function shouldSyncDomSelection(state, editor2) {
  return !state.selection.empty && !isNodeSelection(state.selection) && editor2.isEditable;
}
function shouldPreserveSelection(state, editor2) {
  return shouldSyncDomSelection(state, editor2) && !editor2.isFocused && !editor2.view.dragging;
}
function clearDomSelection() {
  var _window$getSelection;
  (_window$getSelection = window.getSelection()) === null || _window$getSelection === void 0 || _window$getSelection.removeAllRanges();
}
function restoreDomSelection(view) {
  view.focus();
}
var Selection2 = Extension.create({
  name: "selection",
  addOptions() {
    return { className: "selection" };
  },
  addProseMirrorPlugins() {
    let { editor: editor2, options } = this;
    return [new Plugin({
      key: new PluginKey("selection"),
      props: {
        decorations(state) {
          return shouldPreserveSelection(state, editor2) ? DecorationSet.create(state.doc, [Decoration.inline(state.selection.from, state.selection.to, { class: options.className })]) : null;
        },
        handleDOMEvents: {
          blur(view) {
            return shouldSyncDomSelection(view.state, editor2) && clearDomSelection(), !1;
          },
          focus(view) {
            return shouldSyncDomSelection(view.state, editor2) && requestAnimationFrame(() => {
              !editor2.isDestroyed && view.hasFocus() && restoreDomSelection(view);
            }), !1;
          }
        }
      }
    })];
  }
});
function nodeEqualsType({ types, node }) {
  return node && Array.isArray(types) && types.includes(node.type) || node?.type === types;
}
var TrailingNode = Extension.create({
  name: "trailingNode",
  addOptions() {
    return {
      node: void 0,
      notAfter: []
    };
  },
  addProseMirrorPlugins() {
    var _this$editor$schema$t;
    let plugin = new PluginKey(this.name), defaultNode = this.options.node || ((_this$editor$schema$t = this.editor.schema.topNodeType.contentMatch.defaultType) === null || _this$editor$schema$t === void 0 ? void 0 : _this$editor$schema$t.name) || "paragraph", disabledNodes = Object.entries(this.editor.schema.nodes).map(([, value]) => value).filter((node) => (this.options.notAfter || []).concat(defaultNode).includes(node.name));
    return [new Plugin({
      key: plugin,
      appendTransaction: (transactions, __, state) => {
        let { doc: doc3, tr: tr2, schema } = state, shouldInsertNodeAtEnd = plugin.getState(state), endPosition = doc3.content.size, type = schema.nodes[defaultNode];
        if (!transactions.some((transaction) => transaction.getMeta("skipTrailingNode")) && shouldInsertNodeAtEnd)
          return tr2.insert(endPosition, type.create());
      },
      state: {
        init: (_, state) => {
          let lastNode = state.tr.doc.lastChild;
          return !nodeEqualsType({
            node: lastNode,
            types: disabledNodes
          });
        },
        apply: (tr2, value) => {
          if (!tr2.docChanged || tr2.getMeta("__uniqueIDTransaction")) return value;
          let lastNode = tr2.doc.lastChild;
          return !nodeEqualsType({
            node: lastNode,
            types: disabledNodes
          });
        }
      }
    })];
  }
}), UndoRedo = Extension.create({
  name: "undoRedo",
  addOptions() {
    return {
      depth: 100,
      newGroupDelay: 500
    };
  },
  addCommands() {
    return {
      undo: () => ({ state, dispatch }) => undo(state, dispatch),
      redo: () => ({ state, dispatch }) => redo(state, dispatch)
    };
  },
  addProseMirrorPlugins() {
    return [history(this.options)];
  },
  addKeyboardShortcuts() {
    return {
      "Mod-z": () => this.editor.commands.undo(),
      "Shift-Mod-z": () => this.editor.commands.redo(),
      "Mod-y": () => this.editor.commands.redo(),
      "Mod-\u044F": () => this.editor.commands.undo(),
      "Shift-Mod-\u044F": () => this.editor.commands.redo()
    };
  }
});

// node_modules/@tiptap/starter-kit/dist/index.js
var StarterKit = Extension.create({
  name: "starterKit",
  addExtensions() {
    let extensions = [];
    if (this.options.bold !== !1 && extensions.push(Bold.configure(this.options.bold)), this.options.blockquote !== !1 && extensions.push(Blockquote.configure(this.options.blockquote)), this.options.bulletList !== !1 && extensions.push(BulletList.configure(this.options.bulletList)), this.options.code !== !1 && extensions.push(Code.configure(this.options.code)), this.options.codeBlock !== !1 && extensions.push(CodeBlock.configure(this.options.codeBlock)), this.options.document !== !1 && extensions.push(Document.configure(this.options.document)), this.options.dropcursor !== !1 && extensions.push(Dropcursor.configure(this.options.dropcursor)), this.options.gapcursor !== !1 && extensions.push(Gapcursor.configure(this.options.gapcursor)), this.options.hardBreak !== !1 && extensions.push(HardBreak.configure(this.options.hardBreak)), this.options.heading !== !1 && extensions.push(Heading.configure(this.options.heading)), this.options.undoRedo !== !1 && extensions.push(UndoRedo.configure(this.options.undoRedo)), this.options.horizontalRule !== !1 && extensions.push(HorizontalRule.configure(this.options.horizontalRule)), this.options.italic !== !1 && extensions.push(Italic.configure(this.options.italic)), this.options.listItem !== !1 && extensions.push(ListItem.configure(this.options.listItem)), this.options.listKeymap !== !1) {
      var _this$options;
      extensions.push(ListKeymap.configure((_this$options = this.options) === null || _this$options === void 0 ? void 0 : _this$options.listKeymap));
    }
    if (this.options.link !== !1) {
      var _this$options2;
      extensions.push(Link.configure((_this$options2 = this.options) === null || _this$options2 === void 0 ? void 0 : _this$options2.link));
    }
    if (this.options.orderedList !== !1 && extensions.push(OrderedList.configure(this.options.orderedList)), this.options.paragraph !== !1 && extensions.push(Paragraph.configure(this.options.paragraph)), this.options.strike !== !1 && extensions.push(Strike.configure(this.options.strike)), this.options.text !== !1 && extensions.push(Text2.configure(this.options.text)), this.options.underline !== !1) {
      var _this$options3;
      extensions.push(Underline.configure((_this$options3 = this.options) === null || _this$options3 === void 0 ? void 0 : _this$options3.underline));
    }
    if (this.options.trailingNode !== !1) {
      var _this$options4;
      extensions.push(TrailingNode.configure((_this$options4 = this.options) === null || _this$options4 === void 0 ? void 0 : _this$options4.trailingNode));
    }
    return extensions;
  }
}), src_default = StarterKit;

// src/fonts.ts
var FONTS = [
  // Default: designed for Persian screens, distinct, clear at small sizes.
  {
    id: "estedad",
    family: "Sarv Estedad",
    files: [["Estedad.woff2", "100 900"]]
  },
  {
    id: "vazirmatn",
    family: "Sarv Vazirmatn",
    files: [["Vazirmatn.woff2", "100 900"]]
  },
  {
    id: "ibmplex",
    family: "Sarv IBM Plex",
    files: [
      ["IBMPlexSansArabic-Regular.woff2", "400"],
      ["IBMPlexSansArabic-Bold.woff2", "700"]
    ]
  },
  {
    id: "dastkhat",
    family: "Sarv Dastkhat",
    files: [["Dastkhat-Variable.woff2", "100 900"]]
  },
  {
    id: "shabnam",
    family: "Sarv Shabnam",
    files: [
      ["Shabnam.woff2", "400"],
      ["Shabnam-Bold.woff2", "700"]
    ]
  },
  {
    id: "parastoo",
    family: "Sarv Parastoo",
    files: [
      ["Parastoo.woff2", "400"],
      ["Parastoo-Bold.woff2", "700"]
    ]
  },
  {
    id: "naskh",
    family: "Sarv Naskh",
    files: [["NotoNaskhArabic.woff2", "400 700"]]
  },
  { id: "system", family: "", files: [] }
], DEFAULT_FONT = "estedad", FALLBACK = 'Vazirmatn,"Segoe UI",Tahoma,"Geeza Pro",sans-serif';
function fontChoice(id) {
  return FONTS.find((font) => font.id === id) ?? FONTS[0];
}
function fontStack(id) {
  let { family } = fontChoice(id);
  return family ? `"${family}",${FALLBACK}` : `system-ui,${FALLBACK}`;
}

// src/shared.ts
var DEFAULT_PRINT = {
  page: "A4",
  margin: "normal",
  font: "same",
  size: 12,
  leading: 1.9,
  justify: !0,
  header: !0,
  numbers: !0
}, DEFAULT_SETTINGS = {
  theme: "system",
  font: DEFAULT_FONT,
  customPrompts: [],
  enabled: !0,
  aiProvider: "auto",
  aiModel: "",
  aiModels: {},
  aiBaseUrls: {},
  disabledSites: [],
  dictionary: [],
  persianRegister: "auto",
  ganjoor: !0,
  englishInLatin: !1,
  fixAsYouType: !0,
  uiLanguage: "auto",
  categories: {
    correctness: !0,
    clarity: !0,
    engagement: !0,
    delivery: !0
  },
  showMarkdown: !0,
  showAi: !0,
  aiInk: "spectrum",
  focusMode: "off",
  typewriter: !1,
  typewriterInFocus: !0,
  print: DEFAULT_PRINT
}, extensionStorage = () => typeof chrome < "u" ? chrome.storage?.local : void 0;
async function readStored() {
  let storage = extensionStorage();
  if (storage)
    return (await storage.get("settings")).settings;
  try {
    return JSON.parse(localStorage.getItem("sarv.settings") ?? "null") ?? void 0;
  } catch {
    return;
  }
}
async function writeStored(settings2) {
  let storage = extensionStorage();
  storage ? await storage.set({ settings: settings2 }) : localStorage.setItem("sarv.settings", JSON.stringify(settings2));
}
async function getSettings() {
  let settings2 = await readStored();
  return {
    ...DEFAULT_SETTINGS,
    ...settings2,
    categories: { ...DEFAULT_SETTINGS.categories, ...settings2?.categories },
    print: { ...DEFAULT_PRINT, ...settings2?.print }
  };
}
async function updateSettings(patch) {
  let settings2 = { ...await getSettings(), ...patch };
  return await writeStored(settings2), settings2;
}

// src/theme.ts
var themeStyles = `
:root,:host{color-scheme:light;--bg:#fdfbf7;--fg:#17201c;--muted:#68716c;--line:#e7e2d8;--subtle:#f5f1e8;--hover:#eee8dc;--tint:#e3f1ea;--accent:#17634f;--on-accent:#fff;--saffron:#f2ae2e;--shadow:0 22px 50px -18px #12382c33,0 2px 8px #12382c0f;--green:var(--accent);--green-dark:#0e4a3b;--focus:#2b8c71;--font:"Sarv Estedad",Vazirmatn,"Segoe UI",Tahoma,"Geeza Pro",sans-serif;--ease:cubic-bezier(.22,1,.36,1);--spring:linear(0,.06,.24 6%,.67 14%,.93 22%,1.04 30%,1.06 36%,1.03 46%,1 60%,.995 75%,1);--fast:140ms;--mid:260ms;--slow:460ms}
:root[data-theme=dark],:host([data-theme=dark]){color-scheme:dark;--bg:#111715;--fg:#eaeee9;--muted:#98a29d;--line:#29332f;--subtle:#19211e;--hover:#222d29;--tint:#15302a;--accent:#62cfac;--on-accent:#06251c;--saffron:#f5bd4f;--shadow:0 22px 50px -18px #000a,0 2px 8px #0006;--green-dark:#8fe0c5;--focus:#62cfac}
@media(prefers-reduced-motion:reduce){:root,:host{--fast:1ms;--mid:1ms;--slow:1ms;--spring:linear(0,1)}}
`;
function resolvedTheme(theme) {
  return theme === "system" ? matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : theme;
}

// app/src/api.ts
var isNative = !!globalThis.Capacitor?.isNativePlatform?.();

// app/src/checker.ts
var worker, nextId = 0, pending = /* @__PURE__ */ new Map();
function getWorker() {
  return worker || (worker = new Worker("grammar-worker.js"), worker.onmessage = ({ data }) => {
    let request = pending.get(data.id);
    request && (pending.delete(data.id), data.ok ? request.resolve({ issues: data.issues, pending: data.pending === !0 }) : request.reject(new Error(data.error)));
  }, worker.onerror = () => {
    for (let request of pending.values())
      request.reject(new Error("checker"));
    pending.clear(), worker?.terminate(), worker = void 0;
  }, worker);
}
function checkPart(text2, options) {
  return new Promise((resolve, reject) => {
    let id = ++nextId;
    pending.set(id, { resolve, reject }), getWorker().postMessage({ id, text: text2, language: "fa", options });
  });
}
async function check(text2, options, isCurrent = () => !0) {
  let issues = [], pending3 = !1, start2 = 0;
  for (; start2 < text2.length; ) {
    if (!isCurrent()) return { issues, pending: pending3 };
    let end = Math.min(text2.length, start2 + 18e3);
    if (end < text2.length) {
      let lineEnd = text2.lastIndexOf(`
`, end);
      if (lineEnd > start2) end = lineEnd + 1;
      else {
        let space = text2.lastIndexOf(" ", end);
        space > start2 ? end = space + 1 : /[\uD800-\uDBFF]/.test(text2[end - 1]) && end--;
      }
    }
    let part = text2.slice(start2, end);
    if (part.trim()) {
      let result = await checkPart(part, options);
      pending3 ||= result.pending;
      for (let issue of result.issues)
        issues.push({ ...issue, offset: issue.offset + start2 });
    }
    start2 = end;
  }
  return { issues, pending: pending3 };
}

// app/src/text-map.ts
function textMap(doc3) {
  let segments = [], text2 = "", first2 = !0;
  doc3.descendants((node, pos) => node.isTextblock ? (first2 || (text2 += `
`), first2 = !1, node.forEach((child, childOffset) => {
    let at2 = pos + 1 + childOffset;
    child.isText ? (segments.push({
      offset: text2.length,
      pos: at2,
      length: child.text.length
    }), text2 += child.text) : child.type.name === "hardBreak" ? (segments.push({ offset: text2.length, pos: at2, length: 1 }), text2 += `
`) : (segments.push({ offset: text2.length, pos: at2, length: 1 }), text2 += "\uFFFC");
  }), !1) : !0);
  function find2(offset, end = !1) {
    let low = 0, high = segments.length - 1;
    for (; low <= high; ) {
      let middle = low + high >> 1, segment = segments[middle];
      if (offset < segment.offset) high = middle - 1;
      else if (offset > segment.offset + segment.length || !end && offset === segment.offset + segment.length)
        low = middle + 1;
      else return segment;
    }
  }
  return {
    text: text2,
    toPos(offset) {
      let segment = find2(offset) ?? find2(offset, !0);
      return segment ? segment.pos + (offset - segment.offset) : -1;
    },
    range(offset, length) {
      let start2 = find2(offset), end = find2(offset + length, !0);
      if (!start2 || !end) return null;
      let from2 = start2.pos + (offset - start2.offset), to = end.pos + (offset + length - end.offset);
      return doc3.resolve(from2).parent !== doc3.resolve(to).parent ? null : { from: from2, to };
    },
    toOffset(pos) {
      for (let segment of segments)
        if (pos >= segment.pos && pos <= segment.pos + segment.length)
          return segment.offset + (pos - segment.pos);
      return -1;
    }
  };
}

// app/src/issues.ts
var issuesKey = new PluginKey("sarv-issues");
function decorate(doc3, issues, active) {
  return DecorationSet.create(
    doc3,
    issues.map(
      (issue) => Decoration.inline(
        issue.from,
        issue.to,
        {
          class: `sarv-issue sarv-${issue.category}${issue.key === active ? " is-active" : ""}`,
          "data-issue": issue.key
        },
        { key: issue.key }
      )
    )
  );
}
function locate(doc3, issues, mapping, current) {
  let map2 = textMap(doc3), located = [], seen = /* @__PURE__ */ new Set();
  for (let issue of issues) {
    let range = map2.range(issue.offset, issue.length);
    if (!range) continue;
    let from2 = mapping.map(range.from, 1), to = mapping.map(range.to, -1);
    if (to <= from2 || current.textBetween(from2, to) !== issue.original) continue;
    let key4 = `${issue.ruleId}:${from2}:${to}`;
    seen.has(key4) || (seen.add(key4), located.push({ ...issue, key: key4, from: from2, to }));
  }
  return located.sort((a, b) => a.from - b.from);
}
function issueState(state) {
  return issuesKey.getState(state);
}
var Issues = Extension.create({
  name: "sarvIssues",
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: issuesKey,
        state: {
          init: (_, state) => ({
            issues: [],
            active: null,
            decorations: DecorationSet.empty
          }),
          apply(tr2, value, _old, state) {
            let meta = tr2.getMeta(issuesKey), issues = value.issues, active = value.active;
            return tr2.docChanged && (issues = issues.flatMap((issue) => {
              let from2 = tr2.mapping.map(issue.from, 1), to = tr2.mapping.map(issue.to, -1);
              return to <= from2 || state.doc.textBetween(from2, to) !== issue.original ? [] : [{ ...issue, from: from2, to }];
            })), meta?.issues && (issues = meta.issues), meta && "active" in meta && (active = meta.active ?? null), active && !issues.some((issue) => issue.key === active) && (active = null), !tr2.docChanged && !meta ? value : {
              issues,
              active,
              decorations: decorate(state.doc, issues, active)
            };
          }
        },
        props: {
          decorations: (state) => issuesKey.getState(state)?.decorations
        }
      })
    ];
  }
});

// src/fix-as-you-type.ts
function madeFixCard(fix) {
  return {
    id: `fa-fixed:${fix.offset}:${fix.replacement}`,
    ruleId: "fa-fixed",
    offset: fix.offset,
    length: fix.replacement.length,
    original: fix.replacement,
    replacements: [fix.original],
    message: `\xAB\u0633\u0631\u0648\xBB \xAB${fix.original}\xBB \u0631\u0627 \u0628\u0647 \xAB${fix.replacement}\xBB \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0627\u062F. \u0627\u06AF\u0631 \u0647\u0645\u0627\u0646 \xAB${fix.original}\xBB \u062F\u0631\u0633\u062A \u0628\u0648\u062F\u060C \u0628\u0631\u0634 \u06AF\u0631\u062F\u0627\u0646\u06CC\u062F.`,
    shortMessage: "\u062F\u0631\u0633\u062A \u0634\u062F",
    category: "correctness",
    kind: "spelling"
  };
}

// app/src/fix-as-typed.ts
var fixKey = new PluginKey("sarv-fix-as-typed"), HISTORY = "history$";
function onlyMarks(tr2) {
  return tr2.steps.every(
    (step) => /^(add|remove)(Node)?Mark$/.test(step.toJSON().stepType)
  );
}
function followTyping(span, tr2, state) {
  let step = tr2.steps.length === 1 ? tr2.steps[0] : null;
  if (
    // By name, not instanceof: tests can load two copies of prosemirror.
    step?.toJSON().stepType !== "replace" || tr2.getMeta("uiEvent") || tr2.getMeta(HISTORY) || !state.selection.empty
  )
    return null;
  let { from: from2, to, slice: slice2 } = step;
  return slice2.size > 0 && slice2.size <= 2 && state.selection.from === from2 + slice2.size ? span && from2 === to && span.to === from2 ? { from: span.from, to: from2 + slice2.size } : { from: from2, to: from2 + slice2.size } : slice2.size === 0 && span && to === span.to && state.selection.from === from2 && from2 >= span.from ? { from: span.from, to: from2 } : null;
}
var FixAsTyped = Extension.create({
  name: "sarvFixAsTyped",
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: fixKey,
        state: {
          init: () => ({ span: null, made: [], refused: /* @__PURE__ */ new Set() }),
          apply(tr2, value, _old, state) {
            let meta = tr2.getMeta(fixKey);
            if (!tr2.docChanged && !meta) return value;
            let refused = value.refused;
            meta?.refused && refused.add(meta.refused);
            let size = state.doc.content.size, at2 = (from2, word) => from2 + word.length <= size && state.doc.textBetween(from2, from2 + word.length) === word, made = value.made.flatMap((fix) => {
              let from2 = tr2.mapping.map(fix.from, -1);
              return tr2.getMeta(HISTORY) && at2(from2, fix.original) && (!at2(from2, fix.replacement) || fix.original.length > fix.replacement.length) ? (refused.add(fix.original), []) : at2(from2, fix.replacement) ? [{ ...fix, from: from2 }] : [];
            });
            return {
              span: meta?.made || onlyMarks(tr2) ? value.span && {
                from: tr2.mapping.map(value.span.from, -1),
                to: tr2.mapping.map(value.span.to, 1)
              } : tr2.docChanged ? followTyping(value.span, tr2, state) : value.span,
              made: [...made, ...meta?.made ?? []].slice(-5),
              refused
            };
          }
        }
      })
    ];
  }
});
function finished(doc3, pos) {
  let $pos = doc3.resolve(pos);
  return $pos.parentOffset === $pos.parent.content.size ? !0 : /[\s\p{P}]/u.test(doc3.textBetween(pos, pos + 1));
}
function fixTransaction(state, issues) {
  let fix = fixKey.getState(state), span = fix?.span, caret = state.selection;
  if (!fix || !span || !caret.empty) return null;
  let issue = issues.filter((issue2) => {
    let replacement2 = issue2.replacements[0];
    return issue2.autoFix && replacement2 !== void 0 && replacement2 !== issue2.original && issue2.from >= span.from && issue2.to < span.to && issue2.to < caret.from && finished(state.doc, issue2.to) && state.doc.textBetween(issue2.from, issue2.to) === issue2.original && !fix.refused.has(issue2.original);
  }).sort((a, b) => a.from - b.from)[0];
  if (!issue) return null;
  let replacement = issue.replacements[0], tr2 = closeHistory(state.tr).insertText(
    replacement,
    issue.from,
    issue.to
  ), made = [{ from: issue.from, original: issue.original, replacement }];
  return tr2.setMeta(fixKey, { made });
}
function fixCards(state, issues) {
  return (fixKey.getState(state)?.made ?? []).flatMap((fix) => {
    let to = fix.from + fix.replacement.length;
    return issues.some((issue) => fix.from < issue.to && to > issue.from) || state.doc.textBetween(fix.from, to) !== fix.replacement ? [] : [
      {
        ...madeFixCard({ ...fix, offset: 0 }),
        key: `fa-fixed:${fix.from}:${to}`,
        from: fix.from,
        to
      }
    ];
  });
}
function refuse(tr2, word) {
  return tr2.setMeta(fixKey, { refused: word });
}

// app/src/docs.ts
var INDEX = "sarv.docs", prefix = "sarv.doc.";
function listDocs() {
  try {
    return JSON.parse(localStorage.getItem(INDEX) ?? "[]").sort((a, b) => b.updated - a.updated);
  } catch {
    return [];
  }
}
function saveIndex(list) {
  localStorage.setItem(INDEX, JSON.stringify(list));
}
function loadDoc(id) {
  try {
    return JSON.parse(localStorage.getItem(prefix + id) ?? "null") ?? void 0;
  } catch {
    return;
  }
}
function saveDoc(id, content, title) {
  localStorage.setItem(prefix + id, JSON.stringify(content));
  let list = listDocs().filter((doc3) => doc3.id !== id);
  list.push({ id, title, updated: Date.now() }), saveIndex(list);
}
function createDoc(content, title = "") {
  let id = crypto.randomUUID();
  return saveDoc(
    id,
    content ?? { type: "doc", content: [{ type: "paragraph" }] },
    title
  ), id;
}
function deleteDoc(id) {
  localStorage.removeItem(prefix + id), saveIndex(listDocs().filter((doc3) => doc3.id !== id));
}
function exportAll() {
  return {
    sarv: 1,
    exported: (/* @__PURE__ */ new Date()).toISOString(),
    documents: listDocs().map((meta) => ({
      ...meta,
      content: loadDoc(meta.id)
    }))
  };
}
function importAll(data) {
  if ((data?.sarv ?? data?.vira) !== 1 || !Array.isArray(data.documents))
    throw new Error("format");
  let count = 0;
  for (let doc3 of data.documents)
    doc3?.content?.type === "doc" && (createDoc(doc3.content, String(doc3.title ?? "")), count++);
  return count;
}
function keepStorage() {
  navigator.storage?.persist?.().catch(() => {
  });
}
function titleOf(text2) {
  let line = text2.trim().split(`
`)[0]?.trim() ?? "";
  return line.length > 60 ? `${line.slice(0, 57)}\u2026` : line;
}

// app/src/export.ts
var persian = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;
function escapeMarkdown(text2) {
  return text2.replace(/([\\`*_[\]#<>|~])/g, "\\$1");
}
function codeSpan(text2) {
  let longest = Math.max(
    0,
    ...(text2.match(/`+/g) ?? []).map((run3) => run3.length)
  ), fence = "`".repeat(longest + 1), pad = /^`|`$/.test(text2) ? " " : "";
  return `${fence}${pad}${text2}${pad}${fence}`;
}
function inlineMarkdown(nodes = []) {
  return nodes.map((node) => {
    if (node.type === "hardBreak") return `  
`;
    if (node.type !== "text") return "";
    let marks = node.marks ?? [], has = (type) => marks.some((mark) => mark.type === type), raw = node.text ?? "", [, lead, core, trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw), text2 = has("code") ? codeSpan(core) : escapeMarkdown(core);
    if (core) {
      has("bold") && (text2 = `**${text2}**`), has("italic") && (text2 = `*${text2}*`), has("strike") && (text2 = `~~${text2}~~`);
      let link = marks.find((mark) => mark.type === "link");
      if (link) {
        let href = String(link.attrs?.href ?? "").replace(
          /[<>\s]/g,
          encodeURIComponent
        );
        text2 = `[${text2}](<${href}>)`;
      }
    }
    return lead + text2 + trail;
  }).join("");
}
function escapeLineStart(line) {
  return line.replace(/^(\s*)([-+])(?=\s|$)/, "$1\\$2").replace(/^(\s*)([0-9۰-۹٠-٩]{1,9})([.)])(?=\s|$)/, "$1$2\\$3").replace(/^(\s*)(=+|-+)(\s*)$/, "$1\\$2$3");
}
function indentLines(text2, pad) {
  return text2.split(`
`).map((line) => line && pad + line).join(`
`);
}
function blockMarkdown(node) {
  switch (node.type) {
    case "paragraph":
      return inlineMarkdown(node.content).split(`
`).map(escapeLineStart).join(`
`);
    case "heading":
      return `${"#".repeat(node.attrs?.level ?? 1)} ${inlineMarkdown(node.content)}`;
    case "blockquote":
      return (node.content ?? []).map((child) => blockMarkdown(child)).join(`

`).split(`
`).map((line) => line ? `> ${line}` : ">").join(`
`);
    case "codeBlock": {
      let code = (node.content ?? []).map((t2) => t2.text ?? "").join(""), longest = Math.max(
        2,
        ...(code.match(/`+/g) ?? []).map((run3) => run3.length)
      ), fence = "`".repeat(longest + 1);
      return `${fence}
${code}
${fence}`;
    }
    case "horizontalRule":
      return "---";
    case "bulletList":
    case "orderedList":
      return (node.content ?? []).map((item, index) => {
        let marker = node.type === "orderedList" ? `${(node.attrs?.start ?? 1) + index}. ` : "- ", pad = " ".repeat(marker.length), body = (item.content ?? []).map((child) => blockMarkdown(child)).join(`

`);
        return marker + indentLines(body, pad).slice(pad.length);
      }).join(`
`);
    default:
      return inlineMarkdown(node.content);
  }
}
function toMarkdown(doc3) {
  return `${(doc3.content ?? []).map((node) => blockMarkdown(node)).join(`

`).trim()}
`;
}
function toText(doc3) {
  let walk = (node) => node.type === "text" ? node.text ?? "" : node.type === "hardBreak" ? `
` : (node.content ?? []).map(walk).join(
    [
      "doc",
      "bulletList",
      "orderedList",
      "listItem",
      "blockquote"
    ].includes(node.type ?? "") ? `
` : ""
  );
  return `${walk(doc3).trim()}
`;
}
async function toDocx(doc3) {
  let docx = await import("./chunks/dist-QEEAYEAR.js"), { Document: Document2, Packer, Paragraph: Paragraph2, TextRun, HeadingLevel, AlignmentType } = docx, headings = [
    HeadingLevel.HEADING_1,
    HeadingLevel.HEADING_2,
    HeadingLevel.HEADING_3,
    HeadingLevel.HEADING_4
  ], font = { ascii: "Calibri", hAnsi: "Calibri", cs: "Vazirmatn" };
  function runs(nodes = []) {
    let out = [];
    for (let node of nodes) {
      if (node.type === "hardBreak") {
        out.push(new TextRun({ text: "", break: 1 }));
        continue;
      }
      if (node.type !== "text") continue;
      let marks = node.marks ?? [], has = (type) => marks.some((m) => m.type === type);
      for (let piece of (node.text ?? "").match(
        /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿‌\s]+|[^؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿‌]+/g
      ) ?? []) {
        let rtl = persian.test(piece);
        out.push(
          new TextRun({
            text: piece,
            rightToLeft: rtl,
            bold: has("bold"),
            boldComplexScript: has("bold"),
            italics: has("italic"),
            italicsComplexScript: has("italic"),
            strike: has("strike"),
            underline: has("underline") ? {} : void 0,
            font,
            size: 24,
            sizeComplexScript: 26
          })
        );
      }
    }
    return out;
  }
  let paragraphs = [], rtlOf = (node) => {
    let first2 = toText(node).match(/[A-Za-z؀-ۿ]/)?.[0];
    return !first2 || persian.test(first2);
  }, lists = [];
  function add(node, list) {
    switch (node.type) {
      case "heading":
        paragraphs.push(
          new Paragraph2({
            heading: headings[Math.min(3, (node.attrs?.level ?? 1) - 1)],
            bidirectional: rtlOf(node),
            alignment: rtlOf(node) ? AlignmentType.RIGHT : AlignmentType.LEFT,
            children: runs(node.content)
          })
        );
        break;
      case "bulletList":
      case "orderedList": {
        let ordered = node.type === "orderedList", number = ordered ? lists.push(node.attrs?.start ?? 1) - 1 : -1;
        for (let item of node.content ?? [])
          (item.content ?? []).forEach(
            (child, index) => add(child, {
              ordered,
              level: Math.min(3, (list?.level ?? -1) + 1),
              list: ordered ? number : list?.list ?? -1,
              continued: index > 0
            })
          );
        break;
      }
      case "blockquote":
        for (let child of node.content ?? []) add(child);
        break;
      case "horizontalRule":
        paragraphs.push(new Paragraph2({ thematicBreak: !0 }));
        break;
      default: {
        let rtl = rtlOf(node);
        paragraphs.push(
          new Paragraph2({
            bidirectional: rtl,
            alignment: rtl ? AlignmentType.RIGHT : AlignmentType.LEFT,
            ...list ? list.continued ? { indent: { start: 720 * (list.level + 1) } } : list.ordered ? {
              numbering: {
                reference: `numbers-${list.list}`,
                level: list.level
              }
            } : { bullet: { level: list.level } } : {},
            spacing: { after: 160, line: 360 },
            children: runs(node.content)
          })
        );
      }
    }
  }
  for (let node of doc3.content ?? []) add(node);
  let document2 = new Document2({
    numbering: {
      config: lists.map((start2, index) => ({
        reference: `numbers-${index}`,
        levels: [0, 1, 2, 3].map((level) => ({
          level,
          format: "decimal",
          text: `%${level + 1}.`,
          alignment: AlignmentType.START,
          start: level ? 1 : start2,
          style: {
            paragraph: { indent: { start: 720 * (level + 1), hanging: 360 } }
          }
        }))
      }))
    },
    sections: [{ properties: {}, children: paragraphs }]
  });
  return Packer.toBlob(document2);
}
async function saveFile(blob, name) {
  if (!!globalThis.Capacitor?.isNativePlatform?.()) {
    let [{ Filesystem, Directory }, { Share }] = await Promise.all([
      import("./chunks/esm-MZSKFGQG.js"),
      import("./chunks/esm-SYXPECCK.js")
    ]), { uri } = await Filesystem.writeFile({
      path: name,
      data: await toBase64(blob),
      directory: Directory.Cache
    });
    try {
      await Share.share({ title: name, files: [uri] });
    } catch (error) {
      if (!/cancel/i.test(String(error?.message))) throw error;
    }
    return;
  }
  let url = URL.createObjectURL(blob), link = document.createElement("a");
  link.href = url, link.download = name, document.body.append(link), link.click(), link.remove(), setTimeout(() => URL.revokeObjectURL(url), 1e4);
}
function toBase64(blob) {
  return new Promise((resolve, reject) => {
    let reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? ""), reader.onerror = () => reject(reader.error), reader.readAsDataURL(blob);
  });
}
function fileName(title, extension) {
  return `${title.replace(/[\\/:*?"<>|\n\r]+/g, " ").trim().slice(0, 60) || "\u0633\u0631\u0648"}.${extension}`;
}

// app/src/dictation.ts
var MAX_SECONDS = 120, worker2, nextId2 = 0, pending2 = /* @__PURE__ */ new Map(), onProgress, partials = /* @__PURE__ */ new Map(), nextStream = 0, mirror = () => "";
var workerModel = "";
function failAll(error) {
  for (let settle of pending2.values()) settle({ ok: !1, error });
  pending2.clear(), partials.clear();
}
async function getWorker2() {
  let model = mirror();
  if (worker2 && workerModel === model) return worker2;
  worker2?.terminate(), failAll("restarted"), workerModel = model, worker2 = new Worker(
    model ? `speech-worker.js?model=${encodeURIComponent(model)}` : "speech-worker.js"
  );
  let fail = (event) => {
    event?.preventDefault(), worker2?.terminate(), worker2 = void 0, failAll("worker");
  };
  return worker2.onerror = fail, worker2.onmessageerror = fail, worker2.onmessage = ({ data }) => {
    if (data.type === "progress") return onProgress?.(data.loaded, data.total);
    if (data.type === "partial") return partials.get(data.stream)?.(data);
    pending2.get(data.id)?.(data), pending2.delete(data.id);
  }, worker2;
}
async function ask(message, transfer = [], timeout) {
  let target = await getWorker2();
  return new Promise((resolve, reject) => {
    let id = ++nextId2, timer = timeout === void 0 ? void 0 : setTimeout(() => {
      pending2.delete(id), reject(new Error("timeout"));
    }, timeout);
    pending2.set(id, (data) => {
      clearTimeout(timer), data.ok ? resolve(data) : reject(new Error(data.error));
    }), target.postMessage({ id, ...message }, transfer);
  });
}
var speech = {
  status: () => ask({ type: "status" }),
  download(progress) {
    return onProgress = progress, ask({ type: "download" }).finally(() => onProgress = void 0);
  },
  remove: () => ask({ type: "delete" }),
  transcribe: (audio, englishInLatin = !1) => ask({ type: "transcribe", audio, englishInLatin }, [
    audio.buffer
  ]),
  /** Transcribes while the person speaks: `push` each piece of audio as it
   * is recorded; `partial` hears the text so far about once a second. */
  async live(englishInLatin, partial) {
    let stream = ++nextStream, target = await getWorker2();
    partials.set(stream, partial), await ask({ type: "stream-start", stream, englishInLatin }, [], 3e3).catch(
      (error) => {
        throw partials.delete(stream), error;
      }
    );
    let open = !0;
    return {
      push(audio) {
        open && worker2 === target && target.postMessage({ type: "stream-audio", stream, audio });
      },
      async stop() {
        open = !1;
        try {
          let { text: text2 } = await ask({ type: "stream-stop", stream });
          return text2;
        } finally {
          partials.delete(stream);
        }
      },
      cancel() {
        open = !1, partials.delete(stream), worker2 === target && target.postMessage({ type: "stream-cancel", stream });
      }
    };
  }
};
async function record(level, capped, audio) {
  let stream = await navigator.mediaDevices.getUserMedia({
    audio: { channelCount: 1, echoCancellation: !0, noiseSuppression: !0 }
  }), context, source, processor;
  try {
    context = new AudioContext({ sampleRate: 16e3 }), source = context.createMediaStreamSource(stream), processor = context.createScriptProcessor(4096, 1, 1);
  } catch (error) {
    for (let track of stream.getTracks()) track.stop();
    throw context?.close(), error;
  }
  let chunks = [], length = 0, finished2 = !1, release = () => {
    if (!finished2) {
      finished2 = !0, processor.disconnect(), source.disconnect();
      for (let track of stream.getTracks()) track.stop();
      context.close();
    }
  };
  return processor.onaudioprocess = (event) => {
    if (finished2) return;
    let input = event.inputBuffer.getChannelData(0), piece = new Float32Array(input);
    chunks.push(piece), length += input.length, audio?.(piece);
    let peak = 0;
    for (let sample of input) peak = Math.max(peak, Math.abs(sample));
    level(Math.min(1, peak * 2.5)), length >= MAX_SECONDS * 16e3 && (release(), capped());
  }, source.connect(processor), processor.connect(context.destination), {
    async stop() {
      release();
      let audio2 = new Float32Array(length), at2 = 0;
      for (let chunk of chunks)
        audio2.set(chunk, at2), at2 += chunk.length;
      return audio2;
    },
    cancel: release
  };
}

// app/src/dictation-draft.ts
var key = new PluginKey("sarvDictationDraft");
function render2({ stable, text: text2 }, spaced) {
  let box = document.createElement("span");
  box.className = "dictation-draft", box.setAttribute("aria-hidden", "true");
  let settled = stable && text2.startsWith(stable) ? stable : "", changing = document.createElement("span");
  return changing.className = "changing", changing.textContent = text2.slice(settled.length), box.append(`${spaced ? " " : ""}${settled}`, changing), box;
}
function dictationDraft(editor2, at2) {
  let made = !1, plugin = new Plugin({
    key,
    state: {
      init: () => made ? null : (made = !0, { pos: at2, stable: "", text: "" }),
      apply(tr2, draft) {
        if (!draft) return null;
        let next = tr2.getMeta(key);
        return { ...draft, ...next, pos: tr2.mapping.map(draft.pos, -1) };
      }
    },
    props: {
      // While words are shown, the empty editor's placeholder is not.
      attributes: (state) => key.getState(state)?.text ? { class: "dictating" } : {},
      decorations(state) {
        let draft = key.getState(state);
        if (!draft?.text) return null;
        let pos = Math.min(draft.pos, state.doc.content.size), before = state.doc.textBetween(Math.max(0, pos - 1), pos), spaced = !!before && !/\s/.test(before);
        return DecorationSet.create(state.doc, [
          Decoration.widget(pos, () => render2(draft, spaced), {
            side: -1,
            key: `${spaced}|${draft.stable}|${draft.text}`,
            ignoreSelection: !0
          })
        ]);
      }
    }
  });
  return editor2.registerPlugin(plugin), {
    update(stable, text2) {
      editor2.isDestroyed || editor2.view.dispatch(
        editor2.state.tr.setMeta(key, { stable, text: text2 }).setMeta("addToHistory", !1)
      );
    },
    remove() {
      editor2.isDestroyed || editor2.unregisterPlugin(key);
    }
  };
}

// app/src/direction.ts
var LETTER2 = new RegExp("\\p{L}", "u"), RIGHT_TO_LEFT = /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}\p{Script=Adlam}]/u;
function textDirection(text2, fallback) {
  let letter = LETTER2.exec(text2)?.[0];
  return letter ? RIGHT_TO_LEFT.test(letter) ? "rtl" : "ltr" : fallback;
}
function interfaceDirection() {
  return document.documentElement.dir === "ltr" ? "ltr" : "rtl";
}
function decorate2(doc3) {
  let previous = interfaceDirection(), found2 = [];
  return doc3.descendants((node, pos) => {
    if (!node.isBlock) return !1;
    let dir = textDirection(node.textContent, previous);
    return node.isTextblock && (previous = dir), found2.push(Decoration.node(pos, pos + node.nodeSize, { dir })), !node.isTextblock;
  }), DecorationSet.create(doc3, found2);
}
var key2 = new PluginKey("sarvDirection"), BlockDirection = Extension.create({
  name: "blockDirection",
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: key2,
        state: {
          init: (_, state) => decorate2(state.doc),
          apply: (tr2, set) => tr2.docChanged ? decorate2(tr2.doc) : set
        },
        props: {
          decorations: (state) => key2.getState(state)
        }
      })
    ];
  }
});

// app/src/markdown-marks.ts
var INLINE = {
  bold: "**",
  italic: "*",
  strike: "~~",
  code: "`"
}, PERSIAN = "\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9", persianDigits = (n) => String(n).replace(/\d/g, (d) => PERSIAN[Number(d)]);
function blockMark(doc3, pos, block, dir) {
  let $pos = doc3.resolve(pos + 1), depth = $pos.depth, parts = [], quotes = 0;
  for (let d = depth - 1; d > 0; d--)
    $pos.node(d).type.name === "blockquote" && quotes++;
  if (quotes && parts.push(Array(quotes).fill(">").join(" ")), (depth > 1 ? $pos.node(depth - 1) : null)?.type.name === "listItem" && $pos.index(depth - 1) === 0) {
    let list = $pos.node(depth - 2);
    if (list.type.name === "orderedList") {
      let n = (Number(list.attrs.start) || 1) + $pos.index(depth - 2);
      parts.push(`${dir === "rtl" ? persianDigits(n) : n}.`);
    } else parts.push("-");
  }
  return block.type.name === "heading" && parts.push("#".repeat(Number(block.attrs.level) || 1)), parts.join(" ");
}
function inlineMarks(block, start2, out) {
  let runs = [], open = /* @__PURE__ */ new Map();
  block.forEach((child, offset) => {
    let at2 = start2 + offset, names = new Set(
      child.marks.map((m) => m.type.name).filter((name) => name in INLINE)
    );
    for (let [name, run3] of open)
      names.has(name) || (runs.push(run3), open.delete(name));
    for (let name of names) {
      let run3 = open.get(name);
      run3 ? run3.to = at2 + child.nodeSize : open.set(name, { name, from: at2, to: at2 + child.nodeSize });
    }
  }), runs.push(...open.values());
  let inclusive = (name) => block.type.schema.marks[name]?.spec.inclusive !== !1, closes = runs.map((run3) => ({ run: run3, side: inclusive(run3.name) ? 1 : -1 })).sort((a, b) => a.run.to - b.run.to || b.run.from - a.run.from), opens = runs.map((run3) => ({
    run: run3,
    side: run3.from === start2 && inclusive(run3.name) ? -1 : 1
  })).sort((a, b) => a.run.from - b.run.from || b.run.to - a.run.to);
  for (let { run: run3, side } of closes)
    out.push({ pos: run3.to, text: INLINE[run3.name], side, hang: !1 });
  for (let { run: run3, side } of opens)
    out.push({ pos: run3.from, text: INLINE[run3.name], side, hang: !1 });
}
function interfaceDirection2() {
  return typeof document < "u" && document.documentElement.dir === "ltr" ? "ltr" : "rtl";
}
function markdownWidgets(doc3, fallback = interfaceDirection2()) {
  let out = [], previous = fallback;
  return doc3.descendants((node, pos) => {
    if (!node.isBlock) return !1;
    if (!node.isTextblock) return !0;
    let dir = textDirection(node.textContent, previous);
    if (previous = dir, node.type.spec.code) return !1;
    let hang = blockMark(doc3, pos, node, dir);
    return hang && out.push({ pos: pos + 1, text: hang, side: -1, hang: !0 }), inlineMarks(node, pos + 1, out), !1;
  }), out.sort((a, b) => a.pos - b.pos || a.side - b.side);
}
function render3(text2) {
  return () => {
    let span = document.createElement("span");
    return span.className = "md-mark md-inline", span.textContent = text2, span.contentEditable = "false", span.setAttribute("aria-hidden", "true"), span;
  };
}
function decorate3(doc3) {
  return DecorationSet.create(
    doc3,
    markdownWidgets(doc3).map(({ pos, text: text2, side, hang }) => {
      if (hang) {
        let block = doc3.nodeAt(pos - 1);
        return Decoration.node(
          pos - 1,
          pos - 1 + block.nodeSize,
          { "data-md": text2 },
          { markdown: text2, hang: !0 }
        );
      }
      return Decoration.widget(pos, render3(text2), {
        side,
        markdown: text2,
        // Same key, same DOM: no redraw on every keystroke.
        key: `md${side}${text2}`,
        ignoreSelection: !0,
        marks: []
      });
    })
  );
}
var markdownMarksKey = new PluginKey("sarvMarkdownMarks"), shown = !0;
function markdownMarksPlugin() {
  return new Plugin({
    key: markdownMarksKey,
    state: {
      init: (_, state) => ({ show: shown, set: decorate3(state.doc) }),
      apply(tr2, value) {
        let show = tr2.getMeta(markdownMarksKey);
        return show === void 0 && !tr2.docChanged ? value : { show: show ?? value.show, set: decorate3(tr2.doc) };
      }
    },
    props: {
      decorations: (state) => {
        let value = markdownMarksKey.getState(state);
        return value?.show ? value.set : null;
      },
      // CSS hides the browser's own bullets and numbers only while ours show.
      attributes: (state) => markdownMarksKey.getState(state)?.show ? { class: "md-marks" } : {}
    }
  });
}
function setShowMarkdown(view, show) {
  shown = show, view.dispatch(view.state.tr.setMeta(markdownMarksKey, show));
}
function backspaceMarkdown(state, dispatch) {
  let { $from, empty: empty2 } = state.selection;
  if (!empty2 || !$from.parent.isTextblock || $from.parentOffset > 0)
    return !1;
  let block = $from.parent, paragraph2 = state.schema.nodes.paragraph;
  if (block.type.name === "heading" && paragraph2)
    return dispatch?.(
      state.tr.setBlockType($from.pos, $from.pos, paragraph2).scrollIntoView()
    ), !0;
  let depth = $from.depth;
  if (depth > 1 && $from.node(depth - 1).type.name === "blockquote" && $from.index(depth - 1) === 0) {
    let range = $from.blockRange(), target = range && liftTarget(range);
    return range == null || target == null ? !1 : (dispatch?.(state.tr.lift(range, target).scrollIntoView()), !0);
  }
  return !1;
}
var PERSIAN_ORDERED_LIST = /^([۰-۹٠-٩]{1,9})\.\s$/, numberOf = (digits) => Number(
  digits.replace(
    /[۰-۹٠-٩]/g,
    (d) => String(d.charCodeAt(0) - (d >= "\u06F0" ? 1776 : 1632))
  )
);
function persianOrderedListRule(type) {
  return wrappingInputRule({
    find: PERSIAN_ORDERED_LIST,
    type,
    getAttributes: (match) => ({ start: numberOf(match[1]) }),
    joinPredicate: (match, node) => node.childCount + Number(node.attrs.start) === numberOf(match[1])
  });
}
var MarkdownMarks = Extension.create({
  name: "markdownMarks",
  // Before the core and list keymaps, which would join the block instead.
  priority: 110,
  addOptions() {
    return { show: !0 };
  },
  addProseMirrorPlugins() {
    return shown = this.options.show, [markdownMarksPlugin()];
  },
  addKeyboardShortcuts() {
    return {
      Backspace: ({ editor: editor2 }) => editor2.commands.undoInputRule() || backspaceMarkdown(editor2.state, editor2.view.dispatch)
    };
  },
  addInputRules() {
    let type = this.editor.schema.nodes.orderedList;
    return type ? [persianOrderedListRule(type)] : [];
  }
});

// node_modules/marked/lib/marked.esm.js
function X() {
  return { async: !1, breaks: !1, extensions: null, gfm: !0, hooks: null, pedantic: !1, renderer: null, silent: !1, tokenizer: null, walkTokens: null };
}
var $ = X();
function Oe(l3) {
  $ = l3;
}
var W = { exec: () => null };
function Q(l3) {
  let e = [];
  return (t2) => {
    let n = Math.max(0, Math.min(3, t2 - 1)), r = e[n];
    return r || (r = l3(n), e[n] = r), r;
  };
}
function h2(l3, e = "") {
  let t2 = typeof l3 == "string" ? l3 : l3.source, n = { replace: (r, s) => {
    let i = typeof s == "string" ? s : s.source;
    return i = i.replace(x.caret, "$1"), t2 = t2.replace(r, i), n;
  }, getRegex: () => new RegExp(t2, e) };
  return n;
}
var Te = ((l3 = "") => {
  try {
    return !!new RegExp("(?<=1)(?<!1)" + l3);
  } catch {
    return !1;
  }
})(), Ge = "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)", x = { codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm, listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/, beginningSpace: /^[ \t]{1,3}/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, endingSpaceTabChar: /[ \t]$/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, leadingSpaceTab: /^[ \t]+/, multipleSpaceGlobal: /\s+/g, multipleSpaceTabGlobal: /[ \t\r\n]+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm, blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/, blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/, blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/, nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/, listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\][ \t]+\S/, listReplaceTask: /^\[[ xX]\][ \t]+/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableHeader: new RegExp(Ge + "(?:\\n|$)"), tableDelimiter: /[:|]/, tableContent: /[^ \t\r\n]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/, numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (l3) => new RegExp(`^( {0,3}${l3})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: Q((l3) => new RegExp(`^ {0,${l3}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)), hrRegex: Q((l3) => new RegExp(`^ {0,${l3}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)), fencesBeginRegex: Q((l3) => new RegExp(`^ {0,${l3}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)), headingBeginRegex: Q((l3) => new RegExp(`^ {0,${l3}}#{1,6}(?:[ \\t\\n]|$)`)), pedanticHeadingBeginRegex: Q((l3) => new RegExp(`^ {0,${l3}}#`)), htmlBeginRegex: Q((l3) => new RegExp(`^ {0,${l3}}(?:</?(?:${ye})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")), blockquoteBeginRegex: Q((l3) => new RegExp(`^ {0,${l3}}>`)), nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/, listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/ }, ct = /^(?:[ \t]*(?:\n|$))+/, ht = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, dt = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/, ie2 = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, gt = /^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/, oe = / {0,3}#{1,6}(?:[ \t\n]|$)/, Pe = / {0,3}(?:[*+-]|\d{1,9}[.)])/, ye = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", ae = h2(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", ye).getRegex(), Qe = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/, We = (l3) => h2(Qe).replace(/bull/g, Pe).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, l3).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g, "").replace(/html/g, ae).getRegex(), ve = We(oe), je = h2(Qe).replace(/bull/g, Pe).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, oe).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g, ae).getRegex(), Se = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/, kt = /^[^\n]+/, _e = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/, ft = h2(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", _e).replace("title", /(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(), xt = h2(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, Pe).getRegex(), Ce = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, mt = h2("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", Ce).replace("tag", ye).replace("attribute", /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(), $e = (l3, e = oe) => h2(Se).replace("hr", ie2).replace("heading", e).replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", l3).replace("html", ae).getRegex(), bt = $e(x.listInterruptsParagraph), Ue = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/, Rt = $e(Ue), Ze = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/, Ke = (l3) => h2(/^(first)(?:next)*/).replace("first", h2(Ze).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", h2(Ze).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, l3).getRegex(), Ot = Ke(Rt), Ie = { blockquote: Ot, code: ht, def: ft, fences: dt, heading: gt, hr: ie2, html: mt, lheading: ve, lheadingAfterDef: h2(ve).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), list: xt, newline: ct, paragraph: bt, table: W, text: kt }, Tt = h2(Ge + "(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", ie2).replace("heading", oe).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|0{0,8}1[.)])[ \\t]").replace("html", ae).getRegex(), wt = { ...Ie, lheading: je, lheadingAfterDef: h2(je).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), table: Tt, paragraph: h2(Se).replace("hr", ie2).replace("heading", oe).replace("|lheading", "").replace("table", x.tableHeader).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", x.listInterruptsParagraph).replace("html", ae).getRegex() }, Xe = / {0,3}#{1,6}(?:\s|$)/, Pt = We(Xe), yt = { ...Ie, blockquote: Ke($e(Ue, Xe)), html: h2(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment", Ce).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: W, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: h2(Se).replace("hr", ie2).replace("heading", ` *#{1,6} *[^
]`).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").replace("lheading", Pt).getRegex() }, St = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, _t = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Ve = /^( {2,}|\\)\n(?!\s*$)[ \t]*/, Ct = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, M = /[\p{P}\p{S}]/u, V = /[\s\p{P}\p{S}]/u, J = /[^\s\p{P}\p{S}]/u, $t = h2(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, V).getRegex(), It = /[\p{Pi}\p{Ps}"']/u, Je = /(?!~)[\p{P}\p{S}]/u, Lt = /(?!~)[\s\p{P}\p{S}]/u, At = /(?:[^\s\p{P}\p{S}]|~)/u, Et = h2(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", Te ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), Ye = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/, zt = h2(Ye, "u").replace(/punct/g, M).getRegex(), Mt = h2(Ye, "u").replace(/punct/g, Je).getRegex(), Bt = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/, Dt = h2(Bt, "u").replace(/openQuote/g, It).replace(/punct/g, M).getRegex(), et = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", qt = h2(et, "gu").replace(/notPunctSpace/g, J).replace(/punctSpace/g, V).replace(/punct/g, M).getRegex(), Ht = h2(et, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${J.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, At).replace(/punctSpace/g, Lt).replace(/punct/g, Je).getRegex(), vt = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)", jt = h2(vt, "gu").replace(/notPunctSpace/g, J).replace(/punctSpace/g, V).replace(/punct/g, M).getRegex(), Zt = h2("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, J).replace(/punctSpace/g, V).replace(/punct/g, M).getRegex(), Nt = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)", Ft = h2(Nt, "gu").replace(/notPunctSpace/g, J).replace(/punctSpace/g, V).replace(/punct/g, M).getRegex(), Gt = h2(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, M).getRegex(), Qt = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", Wt = h2(Qt, "gu").replace(/notPunctSpace/g, J).replace(/punctSpace/g, V).replace(/punct/g, M).getRegex(), Ut = h2(/\\(punct)/, "gu").replace(/punct/g, M).getRegex(), Kt = h2(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, M).getRegex(), Xt = h2(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Vt = h2(Ce).replace("(?:-->|$)", "-->").getRegex(), Jt = h2("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", Vt).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), tt2 = /\[(?:\\[\s\S]|[^\[\]\\])*\]/, de = h2(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", tt2).getRegex(), ge = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/, Yt = h2(/\((?:char)*\)/).replace("char", ge).getRegex(), en = h2(/\((?:char|p1)*\)/).replace("char", ge).replace("p1", Yt).getRegex(), tn = h2(/\((?:char|p2)*\)/).replace("char", ge).replace("p2", en).getRegex(), nn = h2(/(?!<)(?:char|p3)+/).replace("char", ge).replace("p3", tn).getRegex(), rn = h2(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", de).replace("href", h2(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", nn).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(), sn = h2(/^!?\[(label)\]\[(ref)\]/).replace("label", de).replace("ref", _e).getRegex(), on = h2(/^!?\[(ref)\](?:\[\])?/).replace("ref", _e).getRegex(), Ne = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/, an = h2(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", tt2).getRegex(), ln = h2("reflink|nolink(?!\\()", "g").replace("reflink", h2(/^!?\[(label)\]\[(ref)\]/).replace("label", an).replace("ref", Ne).getRegex()).replace("nolink", h2(/^!?\[(ref)\](?:\[\])?/).replace("ref", Ne).getRegex()).getRegex(), Fe = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, un = /[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/, pn = h2(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, un).getRegex(), Le = { _backpedal: W, anyPunctuation: Ut, anyPunctuationOutsideCode: Kt, autolink: Xt, blockSkip: Et, br: Ve, code: _t, del: W, delLDelim: W, delRDelim: W, emStrongLDelim: zt, emStrongRDelimAst: qt, emStrongRDelimUnd: Zt, escape: St, link: rn, nolink: on, punctuation: $t, reflink: sn, reflinkSearch: ln, tag: Jt, text: Ct, url: W }, cn = { ...Le, emStrongLDelim: Dt, emStrongRDelimAst: jt, emStrongRDelimUnd: Ft, link: h2(/^!?\[(label)\]\((.*?)\)/).replace("label", de).getRegex(), reflink: h2(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", de).getRegex() }, we = { ...Le, emStrongRDelimAst: Ht, emStrongLDelim: Mt, delLDelim: Gt, delRDelim: Wt, url: h2(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", pn).replace("protocol", Fe).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: h2(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocolStart", Te ? "(?<![a-zA-Z])" : "").replace("protocol", Fe).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", Te ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex() }, hn = { ...we, br: h2(Ve).replace("{2,}", "*").getRegex(), text: h2(we.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() }, le = { normal: Ie, gfm: wt, pedantic: yt }, Y = { normal: Le, gfm: we, breaks: hn, pedantic: cn }, dn = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, nt = (l3) => dn[l3];
function P(l3, e) {
  if (e) {
    if (x.escapeTest.test(l3)) return l3.replace(x.escapeReplace, nt);
  } else if (x.escapeTestNoEncode.test(l3)) return l3.replace(x.escapeReplaceNoEncode, nt);
  return l3;
}
function st(l3) {
  return x.numericCharacterReference.test(l3) ? l3.replace(x.numericCharacterReferenceOrAmpersand, (e, t2, n) => {
    if (t2 === void 0 && n === void 0) return "&amp;";
    let r = t2 === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t2, 10);
    return r === 0 || r > 1114111 || r >= 55296 && r <= 57343 ? "\uFFFD" : r === 38 ? "&amp;" : String.fromCodePoint(r);
  }) : l3;
}
function Ae(l3) {
  try {
    l3 = encodeURI(l3).replace(x.percentDecode, "%");
  } catch {
    return null;
  }
  return l3;
}
function ke(l3, e) {
  let t2 = l3.replace(x.findPipe, (s, i, o) => {
    let a = !1, p = i;
    for (; --p >= 0 && o[p] === "\\"; ) a = !a;
    return a ? "|" : " |";
  }), n = t2.split(x.splitPipe), r = 0;
  if (x.tableContent.test(n[0]) || n.shift(), n.length > 0 && !x.tableContent.test(n[n.length - 1]) && n.pop(), e) if (n.length > e) n.splice(e);
  else for (; n.length < e; ) n.push("");
  for (; r < n.length; r++) {
    let s = n[r], i = s.search(x.tableContent);
    if (i === -1) {
      n[r] = "";
      continue;
    }
    let o = s.length;
    for (; !x.tableContent.test(s[o - 1]); ) o--;
    n[r] = s.slice(i, o).replace(x.slashPipe, "|");
  }
  return n;
}
function B(l3, e, t2) {
  let n = l3.length;
  if (n === 0) return "";
  let r = 0;
  for (; r < n; ) {
    let s = l3.charAt(n - r - 1);
    if (s === e && !t2) r++;
    else if (s !== e && t2) r++;
    else break;
  }
  return l3.slice(0, n - r);
}
function Ee(l3) {
  let e = l3.split(`
`), t2 = e.length - 1;
  for (; t2 >= 0 && x.blankLine.test(e[t2]); ) t2--;
  return e.length - t2 <= 2 ? l3 : e.slice(0, t2 + 1).join(`
`);
}
function te(l3, e = !1) {
  let t2 = e ? x.multipleSpaceGlobal : x.multipleSpaceTabGlobal;
  return l3.trim().replace(t2, " ").toLowerCase().toUpperCase().toLowerCase();
}
function ze(l3, e) {
  if (l3.indexOf(e[0]) === -1 && l3.indexOf(e[1]) === -1) return -1;
  let t2 = 0;
  for (let n = 0; n < l3.length; n++) if (l3[n] === "\\") n++;
  else if (l3[n] === e[0]) t2++;
  else if (l3[n] === e[1] && (t2--, t2 < 0)) return n;
  return t2 > 0 ? -2 : -1;
}
var ee = /* @__PURE__ */ new WeakMap();
function Me(l3) {
  let e = { "*": -1, _: -1 }, t2 = -1, n = l3.length;
  for (let r = 0; r < n; r++) {
    let s = l3[r];
    if (s !== "*" && s !== "_" && s !== "~") continue;
    let i = r === 0 ? `
` : l3[r - 1], o = r + 1;
    for (; o < n && l3[o] === s; ) o++;
    i !== " " && i !== "	" && i !== `
` && i !== "\r" && i !== "\f" && (s === "~" ? t2 = r : e[s] = r), r = o - 1;
  }
  return { maskedSrc: l3, lastPossibleEmStrongCloserIndex: e, lastPossibleDelCloserIndex: t2 };
}
function it(l3, e) {
  let t2 = Me(e), n = ee.get(l3);
  n ? n.push(t2) : ee.set(l3, [t2]);
}
function ot(l3) {
  let e = ee.get(l3);
  e && (e.pop(), e.length === 0 && ee.delete(l3));
}
function fe(l3, e, t2) {
  let n = ee.get(l3)?.at(-1);
  return n && n.maskedSrc === e ? n.lastPossibleEmStrongCloserIndex[t2] : Me(e).lastPossibleEmStrongCloserIndex[t2];
}
function xe(l3, e) {
  let t2 = ee.get(l3)?.at(-1);
  return t2 && t2.maskedSrc === e ? t2.lastPossibleDelCloserIndex : Me(e).lastPossibleDelCloserIndex;
}
function ne(l3, e = 0) {
  let t2 = e, n = "";
  for (let r of l3) if (r === "	") {
    let s = 4 - t2 % 4;
    n += " ".repeat(s), t2 += s;
  } else n += r, t2++;
  return n;
}
function at(l3) {
  let e, t2 = !1;
  return l3.map((n) => {
    if (t2) return n;
    let { depth: r, expanded: s, keptIndent: i, content: o } = gn(n, e?.depth ?? 1 / 0);
    if (e?.depth !== r && (e = void 0), e) {
      let p = x.blockquoteFenceClose.exec(o)?.[1];
      return !p || p[0] !== e.marker[0] || p.length < e.marker.length ? i : (e = void 0, s);
    }
    if (t2 = x.blockquoteListItemStart.test(o), t2) return n;
    let a = x.blockquoteFenceOpen.exec(o)?.[1];
    return a && (e = { marker: a, depth: r }), s;
  }).join(`
`);
}
function gn(l3, e) {
  let t2 = 0, n = 0, r = 0, s = 0, i = "";
  for (; r < e; ) {
    let u = t2, d = n;
    for (; l3[u] === " " || l3[u] === "	"; ) d += rt(l3[u], d), u++;
    if (l3[u] !== ">" || d - s > 3) break;
    i += " ".repeat(d - n) + ">", r++, t2 = u + 1, n = d + 1, s = l3[t2] === " " || l3[t2] === "	" ? n + 1 : n;
  }
  if (r === 0) return { depth: r, expanded: l3, keptIndent: l3, content: l3 };
  let o = "", a = "";
  for (; (l3[t2] === " " || l3[t2] === "	") && n < s + 4; ) {
    let u = rt(l3[t2], n);
    o += " ".repeat(u), a += n < s && u > 1 ? " ".repeat(u) : l3[t2], n += u, t2++;
  }
  let p = l3.slice(t2);
  return { depth: r, expanded: i + o + p, keptIndent: i + a + p, content: " ".repeat(Math.max(0, n - s)) + p };
}
function rt(l3, e) {
  return l3 === "	" ? 4 - e % 4 : 1;
}
function kn(l3, e) {
  let t2 = "";
  for (let n = 0; n < l3.length; n++) {
    if (l3[n] === "`") {
      let r = e.inline.code.exec(l3.slice(n));
      if (r) {
        t2 += r[0], n += r[0].length - 1;
        continue;
      }
    }
    if (l3[n] === "\\" && (l3[n + 1] === "[" || l3[n + 1] === "]")) {
      t2 += l3[n + 1], n++;
      continue;
    }
    t2 += l3[n];
  }
  return t2;
}
function lt(l3, e, t2, n, r) {
  let s = e.href, i = e.title || null, o = kn(l3[1], r), a = l3[0].charAt(0) === "!", p = n.state.inLink, u = n.state.linkEmitted, d = n.state.inRawBlock;
  n.state.inLink = !0, n.state.linkEmitted = !1;
  let k = n.inlineTokens(o), g = n.state.linkEmitted;
  if (n.state.linkEmitted = u, n.state.inLink = p, !a) {
    if (g) {
      n.state.inRawBlock = d;
      return;
    }
    n.state.linkEmitted = !0;
  }
  return { type: a ? "image" : "link", raw: t2, href: s, title: i, text: o, tokens: k };
}
function fn(l3, e, t2, n) {
  let r = l3.match(t2.other.indentCodeCompensation);
  if (r === null) return e;
  let s = r[1].length;
  return e.split(`
`).map((i) => {
    let o = i.match(t2.other.beginningSpace);
    if (o === null) return i;
    let [a] = o, p = a.indexOf("	");
    if (p !== -1 && p < s) {
      if (n) return " ".repeat(4 - s) + i.slice(p + 1);
      if (l3[s] === "~") return i;
    }
    return i.slice(Math.min(a.length, s));
  }).join(`
`);
}
function ut(l3, e, t2) {
  let n = l3, r;
  for (; !e.test(n) && (r = t2.other.nestedBlockMarker.exec(n)); ) n = n.slice(r[0].length);
  return n;
}
function pt(l3, e, t2, n) {
  if (!e.includes("<")) return !1;
  for (let r = 0; r < e.length; r++) {
    if (e[r] === "\\") {
      r++;
      continue;
    }
    if (e[r] === "`") {
      let o = n.inline.code.exec(e.slice(r));
      if (o) {
        r += o[0].length - 1;
        continue;
      }
    }
    if (e[r] !== "<") continue;
    let s = l3.slice(t2 + r), i = n.inline.tag.exec(s) || n.inline.autolink.exec(s);
    if (i) {
      if (i[0].length > e.length - r) return !0;
      r += i[0].length - 1;
    }
  }
  return !1;
}
var I = class {
  options;
  rules;
  lexer;
  constructor(e) {
    this.options = e || $;
  }
  space(e) {
    let t2 = this.rules.block.newline.exec(e);
    if (t2 && t2[0].length > 0) return { type: "space", raw: t2[0] };
  }
  code(e) {
    if (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def") return;
    let t2 = this.rules.block.code.exec(e);
    if (t2) {
      let n = this.options.pedantic ? t2[0] : Ee(t2[0]), r = n.replace(this.rules.other.codeRemoveIndent, "");
      return { type: "code", raw: n, codeBlockStyle: "indented", text: r };
    }
  }
  fences(e) {
    let t2 = this.rules.block.fences.exec(e);
    if (t2) {
      let n = t2[0], r = fn(n, t2[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
      t2[3] !== void 0 && (r === "" || r.endsWith(`
`)) && (r += `
`);
      let s = t2[2];
      if (s) {
        let i = 0, o = s.length;
        for (; i < o && (s[i] === " " || s[i] === "	"); ) i++;
        for (; o > i && (s[o - 1] === " " || s[o - 1] === "	"); ) o--;
        s = s.slice(i, o).replace(this.rules.inline.anyPunctuation, "$1");
      }
      return { type: "code", raw: n, lang: s, text: r };
    }
  }
  heading(e) {
    let t2 = this.rules.block.heading.exec(e);
    if (t2) {
      let n = t2[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        let r = B(n, "#");
        (this.options.pedantic || !r || this.rules.other.endingSpaceTabChar.test(r)) && (n = r.trim());
      }
      return { type: "heading", raw: B(t2[0], `
`), depth: t2[1].length, text: n, tokens: this.lexer.inline(n) };
    }
  }
  hr(e) {
    let t2 = this.rules.block.hr.exec(e);
    if (t2) return { type: "hr", raw: B(t2[0], `
`) };
  }
  blockquote(e) {
    let t2 = this.rules.block.blockquote.exec(e);
    if (t2) {
      let n = B(t2[0], `
`).split(`
`), r = "", s = "", i = [];
      for (; n.length > 0; ) {
        let o = !1, a = [], p;
        for (p = 0; p < n.length; p++) if (this.rules.other.blockquoteStart.test(n[p])) a.push(n[p]), o = !0;
        else if (!o) a.push(n[p]);
        else break;
        n = n.slice(p);
        let u = a.join(`
`), k = (this.lexer.state.top && !this.lexer.state.inBlockquote && u.includes("	") ? at(a) : u).replace(this.rules.other.blockquoteMarkerWhitespace, (R, _, b) => b.startsWith(" ") ? _ + " " + b.slice(1) : _ + ne(b, _.length)).replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        r = r ? `${r}
${u}` : u, s = s ? `${s}
${k}` : k;
        let g = this.lexer.state.top, c = this.lexer.state.inBlockquote, O = this.lexer.state.lastToken;
        if (this.lexer.state.top = !0, this.lexer.state.inBlockquote = !0, this.lexer.blockTokens(k, i, !0), this.lexer.state.top = g, this.lexer.state.inBlockquote = c, n.length === 0) break;
        let m = i.length - 1;
        for (; !this.options.pedantic && m >= 0 && i[m].type === "space"; ) m--;
        let w = i[m], f = i.slice(m + 1).map((R) => R.raw).join("");
        if (w?.type === "code" || w?.type === "heading" || w?.type === "hr" || w?.type === "html" || w?.type === "table") break;
        if (w?.type === "blockquote") {
          let R = w, _ = n.join(`
`), b = R.raw + f + `
` + _.replace(this.rules.other.blockquoteSetextReplace2, "");
          this.lexer.state.inBlockquote = !0, this.lexer.state.lastToken = i[m - 1];
          let L = this.blockquote(b);
          this.lexer.state.inBlockquote = c, this.lexer.state.lastToken = O, i.splice(m, i.length - m, L);
          let A = b.substring(L.raw.length).replace(/^\n/, ""), E = A ? A.split(`
`).length : 0, Z = E ? n.slice(0, -E) : n;
          if (Z.length > 0 && (r = `${r}
${Z.join(`
`)}`), s = s.substring(0, s.length - f.length - R.text.length) + L.text, n = n.slice(Z.length), n.length > 0 && this.rules.other.blockquoteStart.test(n[0])) continue;
          break;
        } else if (w?.type === "list") {
          let R = w, _ = R.raw + f + `
` + n.join(`
`);
          this.lexer.state.inBlockquote = !0, this.lexer.state.lastToken = i[m - 1];
          let b = this.list(_);
          this.lexer.state.top = g, this.lexer.state.inBlockquote = c, this.lexer.state.lastToken = O, i.splice(m, i.length - m, b);
          let L = R.raw.length + f.length, A = b.raw.length > L ? _.slice(L + 1, b.raw.length).split(`
`).length : 0;
          if (A > 0) {
            let E = n.slice(0, A).join(`
`);
            r = `${r}
${E}`, s = `${s}
${E}`;
          }
          if (n = n.slice(A), n.length > 0 && !this.rules.other.blockquoteStart.test(n[0])) break;
          continue;
        }
      }
      return { type: "blockquote", raw: r, tokens: i, text: s };
    }
  }
  list(e) {
    let t2 = this.rules.block.list.exec(e);
    if (t2) {
      if (!this.options.pedantic && this.lexer.state.lastToken?.type === "text" && !this.rules.other.listInterruptsParagraph.test(e)) return;
      let n = e, r = () => n.length - e.length, s = t2[1].trim(), i = s.length > 1, o = { type: "list", raw: "", ordered: i, start: i ? +s.slice(0, -1) : "", loose: !1, items: [] };
      s = i ? `\\d{1,9}\\${s.slice(-1)}` : `\\${s}`, this.options.pedantic && (s = i ? s : "[*+-]");
      let a = this.rules.other.listItemRegex(s), p = !1;
      for (; e; ) {
        let g = !1, c = "";
        if (!(t2 = a.exec(e)) || this.rules.block.hr.test(e)) break;
        let O = r();
        e = e.substring(t2[0].length);
        let m = t2[2].split(`
`, 1)[0], w = t2[1].length, f = this.options.pedantic ? ne(m, w) : m.replace(this.rules.other.leadingSpaceTab, (A) => ne(A, w)), R = e.split(`
`, 1)[0], _ = !f.trim(), b = 0;
        if (this.options.pedantic ? (b = 2, c = f.trimStart()) : _ ? b = w + 1 : (b = f.search(this.rules.other.nonSpaceChar), b = b > 4 ? 1 : b, c = f.slice(b), f = c, b += w), _ && this.rules.other.blankLine.test(R) && (e = e.substring(R.length + 1), g = !0), !g) {
          let A = this.rules.other.nextBulletRegex(b), E = this.rules.other.hrRegex(b), Z = this.rules.other.fencesBeginRegex(b), G = this.options.pedantic ? this.rules.other.pedanticHeadingBeginRegex(b) : this.rules.other.headingBeginRegex(b), re = this.rules.other.htmlBeginRegex(b), pe = this.rules.other.blockquoteBeginRegex(b), ce = !1, N = this.options.pedantic ? -2 : -1, De = 0, he = 0;
          for (; e; ) {
            let qe = e.split(`
`, 1)[0], q;
            if (R = qe, this.options.pedantic ? (R = R.replace(this.rules.other.listReplaceNesting, "  "), q = R) : q = R.replace(this.rules.other.leadingSpaceTab, (H) => ne(H)), Z.test(R) || G.test(R) || re.test(R) || pe.test(R) || A.test(R) || E.test(R)) break;
            if (q.search(this.rules.other.nonSpaceChar) >= b || !R.trim()) c += `
` + q.slice(b), ce = !1;
            else {
              if (_) break;
              if (N > -2 && he <= c.length) {
                for (let C of c.slice(he).split(`
`)) {
                  let K = C.search(this.rules.other.nonSpaceChar);
                  if (N >= 0 && K >= 0 && (K >= N + 4 || !this.rules.other.listTextInterrupt.test(C.slice(K)))) continue;
                  N = -1;
                  let v = C.includes("	") ? C : ut(C, E, this.rules), se = v.search(this.rules.other.nonSpaceChar);
                  if (se < 0 || se > 3) continue;
                  let Re = v.slice(se);
                  if (!this.rules.other.listTextInterrupt.test(Re)) N = C.length - Re.length, De = v === C ? N + 4 : 0;
                  else if ("`~<".includes(Re[0])) {
                    N = -2;
                    break;
                  }
                }
                he = c.length + 1;
              }
              let H = f;
              if (!this.options.pedantic && !c.includes(`
`) && !f.includes("	") && (H = ut(f, E, this.rules), !H.trim())) break;
              let me = H.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4;
              if (me && N < 0 || Z.test(H) || G.test(H) || re.test(H) || E.test(H)) break;
              if (!this.options.pedantic && !ce) {
                let C = f.replace(this.rules.other.nestedContainerMarkers, "");
                if (this.rules.block.fences.test(C) || this.rules.block.heading.test(C) || this.rules.block.hr.test(C)) break;
              }
              let He = !this.options.pedantic && this.rules.other.listSetextUnderline.test(R) && (me || !R.includes("	") && this.rules.block.lheading.test(`${f}
${R}`)) ? " ".repeat(me ? De : 4) + R.trimStart() : R, be = !this.options.pedantic && !ce && q.startsWith("    ") ? this.rules.block.list.exec(f) : null;
              if (be?.[2]) {
                let C = be[1].length, K = be[2].replace(this.rules.other.leadingSpaceTab, (se) => ne(se, C)), v = K.search(this.rules.other.nonSpaceChar);
                v > 0 && v <= 4 && !this.rules.other.nestedBlockMarker.test(K.slice(v)) && q.search(this.rules.other.nonSpaceChar) >= C + v && this.rules.other.listInterruptsParagraph.test(q.slice(C + v)) && (He = `    ${q}`);
              }
              c += `
` + He, he = c.length + 1, ce = !0;
            }
            _ = !R.trim(), e = e.substring(qe.length + 1), f = q.slice(b);
          }
        }
        let L = n.slice(O, r());
        o.loose || (p ? o.loose = !0 : this.rules.other.doubleBlankLine.test(L) && (p = !0)), o.items.push({ type: "list_item", raw: L, task: !!this.options.gfm && this.rules.other.listIsTask.test(c), loose: !1, text: c, tokens: [] });
      }
      let u = o.items.at(-1);
      if (u) u.raw = u.raw.trimEnd(), u.text = u.text.trimEnd();
      else return;
      o.raw = n.slice(0, r()).trimEnd();
      let d = [], k = this.lexer.state.top;
      for (let g of o.items) if (this.lexer.state.top = !1, d.push(this.lexer.inlineQueue.length), g.tokens = this.lexer.blockTokens(g.text, []), !o.loose) {
        let c = g.tokens.filter((m) => m.type === "space"), O = c.length > 0 && c.some((m) => this.rules.other.anyLine.test(m.raw));
        o.loose = O;
      }
      this.lexer.state.top = k;
      for (let g = 0; g < o.items.length; g++) {
        let c = o.items[g], O = c.tokens[0];
        if (c.task && (O?.type === "text" || O?.type === "paragraph")) {
          c.text = c.text.replace(this.rules.other.listReplaceTask, ""), O.raw = O.raw.replace(this.rules.other.listReplaceTask, ""), O.text = O.text.replace(this.rules.other.listReplaceTask, "");
          let m = this.lexer.inlineQueue;
          for (let f = d[g]; f < m.length; f++) if (m[f].tokens === O.tokens) {
            m[f].src = m[f].src.replace(this.rules.other.listReplaceTask, "");
            break;
          }
          let w = this.rules.other.listTaskCheckbox.exec(c.raw);
          if (w) {
            let f = { type: "checkbox", raw: w[0] + " ", checked: w[0] !== "[ ]" };
            c.checked = f.checked, o.loose ? c.tokens[0] && ["paragraph", "text"].includes(c.tokens[0].type) && "tokens" in c.tokens[0] && c.tokens[0].tokens ? (c.tokens[0].raw = f.raw + c.tokens[0].raw, c.tokens[0].text = f.raw + c.tokens[0].text, c.tokens[0].tokens.unshift(f)) : c.tokens.unshift({ type: "paragraph", raw: f.raw, text: f.raw, tokens: [f] }) : c.tokens.unshift(f);
          }
        } else c.task && (c.task = !1);
      }
      if (o.loose) for (let g of o.items) {
        g.loose = !0;
        for (let c of g.tokens) c.type === "text" && (c.type = "paragraph");
      }
      return o;
    }
  }
  html(e) {
    let t2 = this.rules.block.html.exec(e);
    if (t2) {
      let n = this.lexer.state.lastToken?.type;
      if (!this.options.pedantic && (n === "paragraph" || n === "text") && !this.rules.other.htmlBeginRegex(4).test(e)) return;
      let r = Ee(t2[0]);
      return { type: "html", block: !0, raw: r, pre: t2[1] === "pre" || t2[1] === "script" || t2[1] === "style", text: r };
    }
  }
  def(e) {
    let t2 = this.rules.block.def.exec(e);
    if (t2) {
      if (!this.rules.other.startAngleBracket.test(t2[2]) && ze(t2[2], "()") !== -1) return;
      let n = te(t2[1], this.options.pedantic), r = t2[2] ? t2[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", s = t2[3] ? t2[3].substring(1, t2[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t2[3];
      return { type: "def", tag: n, raw: B(t2[0], `
`), href: r, title: s };
    }
  }
  table(e) {
    let t2, n;
    if (this.options.gfm && !this.options.pedantic) {
      let o = this.rules.other.tableHeader.exec(e);
      if (!o || !this.rules.other.tableDelimiter.test(o[2]) || (t2 = ke(o[1]), n = o[2].replace(this.rules.other.tableAlignChars, "").split("|"), t2.length !== n.length)) return;
    }
    let r = this.rules.block.table.exec(e);
    if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
    t2 ??= ke(r[1]), n ??= r[2].replace(this.rules.other.tableAlignChars, "").split("|");
    let s = this.rules.other.tableContent.test(r[3] ?? "") ? r[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], i = { type: "table", raw: B(r[0], `
`), header: [], align: [], rows: [] };
    if (t2.length === n.length) {
      for (let o of n) this.rules.other.tableAlignRight.test(o) ? i.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? i.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? i.align.push("left") : i.align.push(null);
      for (let o = 0; o < t2.length; o++) i.header.push({ text: t2[o], tokens: this.lexer.inline(t2[o]), header: !0, align: i.align[o] });
      for (let o of s) i.rows.push(ke(o, i.header.length).map((a, p) => ({ text: a, tokens: this.lexer.inline(a), header: !1, align: i.align[p] })));
      return i;
    }
  }
  lheading(e) {
    let n = (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def" ? this.rules.block.lheadingAfterDef : this.rules.block.lheading).exec(e);
    if (n) {
      let r = n[1].trim();
      return { type: "heading", raw: B(n[0], `
`), depth: n[2].charAt(0) === "=" ? 1 : 2, text: r, tokens: this.lexer.inline(r) };
    }
  }
  paragraph(e) {
    let t2 = this.rules.block.paragraph.exec(e);
    if (t2) {
      let n = t2[1].charAt(t2[1].length - 1) === `
` ? t2[1].slice(0, -1) : t2[1];
      return { type: "paragraph", raw: t2[0], text: n, tokens: this.lexer.inline(n) };
    }
  }
  text(e) {
    let t2 = this.rules.block.text.exec(e);
    if (t2) {
      let n = t2[0], r = t2[0], s = this.rules.other.textIndentedContinuation.exec(e.slice(n.length));
      return s && (n += s[0], r += s[0].replace(this.rules.other.codeRemoveIndent, "")), { type: "text", raw: n, text: r, tokens: this.lexer.inline(r) };
    }
  }
  escape(e) {
    if (e.charCodeAt(0) !== 92) return;
    let t2 = this.rules.inline.escape.exec(e);
    if (t2) return { type: "escape", raw: t2[0], text: t2[1] };
  }
  tag(e) {
    if (e.charCodeAt(0) !== 60) return;
    let t2 = this.rules.inline.tag.exec(e);
    if (t2) return !this.lexer.state.inLink && this.rules.other.startATag.test(t2[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t2[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t2[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t2[0]) && (this.lexer.state.inRawBlock = !1), { type: "html", raw: t2[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: !1, text: t2[0] };
  }
  link(e) {
    if (this.lexer.state.linkParenPossible === !1) return;
    let t2 = e.charCodeAt(0);
    if (t2 !== 91 && t2 !== 33) return;
    let n = this.rules.inline.link.exec(e);
    if (n) {
      let r = n[0].charAt(0) === "!" ? 2 : 1;
      if (!this.options.pedantic && pt(e, n[1], r, this.rules)) return;
      let s = n[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(s)) {
        if (!this.rules.other.endAngleBracket.test(s)) return;
        let p = B(s.slice(0, -1), "\\");
        if ((s.length - p.length) % 2 === 0) return;
      } else {
        let p = ze(n[2], "()");
        if (p === -2) return;
        if (p > -1) {
          let d = (n[0].indexOf("!") === 0 ? 5 : 4) + n[1].length + p;
          n[2] = n[2].substring(0, p), n[0] = n[0].substring(0, d).trim(), n[3] = "";
        }
      }
      let i = B(n[0].slice(0, -1), "\\");
      if ((n[0].length - i.length) % 2 === 0) return;
      let o = n[2], a = "";
      if (this.options.pedantic) {
        let p = this.rules.other.pedanticHrefTitle.exec(o);
        p && (o = p[1], a = p[3]);
      } else a = n[3] ? n[3].slice(1, -1) : "";
      return this.options.pedantic && (o = o.trim()), this.rules.other.startAngleBracket.test(o) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(s) ? o = o.slice(1) : o = o.slice(1, -1)), lt(n, { href: o && o.replace(this.rules.inline.anyPunctuation, "$1"), title: a && a.replace(this.rules.inline.anyPunctuation, "$1") }, n[0], this.lexer, this.rules);
    }
  }
  reflink(e, t2) {
    let n = e.charCodeAt(0);
    if (n !== 91 && n !== 33) return;
    let r;
    if ((r = this.rules.inline.reflink.exec(e)) || (r = this.rules.inline.nolink.exec(e))) {
      let s = r[0].charAt(0) === "!" ? 2 : 1;
      if (!this.options.pedantic && pt(e, r[1], s, this.rules)) return;
      let i = t2[te(r[2] || r[1], this.options.pedantic)];
      if (!i) {
        let o = r[0].charAt(0);
        return { type: "text", raw: o, text: o };
      }
      return lt(r, i, r[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t2, n = "") {
    let r = this.rules.inline.emStrongLDelim.exec(e);
    if (!r || !r[1] && !r[2] && !r[3] && !r[4]) return;
    let s = r[0][0], i = n === s, o = t2.length - e.length, a = o;
    for (; !this.options.pedantic && a > 0 && t2[a - 1] === s; ) a--;
    let p = [...t2.slice(Math.max(0, a - 2), a)].at(-1) ?? "", u = p === "*" || p === "_" || !!this.rules.inline.punctuation.exec(p);
    a < o && (n = p);
    let d = a < o ? u : n === "*" || n === "_" || !!this.rules.inline.punctuation.exec(n);
    if (r[4] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    let k = r[1] || r[3] || "";
    if (!k || !n || d) {
      let g = [...r[0]].length - 1, c, O, m = g, w = 0, f = o - a + g, R = !this.options.pedantic && !!p.trim() && (!!k || s === "*" && !u);
      if (s !== "*" && s !== "_") return;
      let _ = s === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, b = fe(this, t2, s), L = t2.length - e.length + g;
      if (b < L) return;
      t2 = t2.slice(-1 * e.length + g);
      let A = b - L;
      for (_.lastIndex = 0; (r = _.exec(t2)) !== null && !(r.index > A); ) {
        if (c = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !c) continue;
        O = [...c].length;
        let E = O > m - g;
        if (r[3] || r[4]) {
          m += O;
          continue;
        } else if ((r[5] || r[6] || R && E) && f % 3 && !((f + O) % 3)) {
          if (i && (r[5] || r[6])) break;
          w += O;
          continue;
        }
        if (m -= O, m > 0) continue;
        O = Math.min(O, O + m + w);
        let Z = [...r[0]][0].length, G = e.slice(0, g + r.index + Z + O);
        if (Math.min(g, O) % 2) {
          let pe = G.slice(1, -1);
          return { type: "em", raw: G, text: pe, tokens: this.lexer.inlineTokens(pe) };
        }
        let re = G.slice(2, -2);
        return { type: "strong", raw: G, text: re, tokens: this.lexer.inlineTokens(re) };
      }
    }
  }
  codespan(e) {
    if (e.charCodeAt(0) !== 96) return;
    let t2 = this.rules.inline.code.exec(e);
    if (t2) {
      let n = t2[2].replace(this.rules.other.newLineCharGlobal, " "), r = this.rules.other.nonSpaceChar.test(n), s = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return r && s && (n = n.substring(1, n.length - 1)), { type: "codespan", raw: t2[0], text: n };
    }
  }
  br(e) {
    let t2 = e.charCodeAt(0);
    if (t2 !== 32 && t2 !== 92 && t2 !== 10) return;
    let n = this.rules.inline.br.exec(e);
    if (n) return { type: "br", raw: n[0] };
  }
  del(e, t2, n = "") {
    if (e.charCodeAt(0) !== 126) return;
    let r = this.rules.inline.delLDelim.exec(e);
    if (r && (!r[1] || !n || this.rules.inline.punctuation.exec(n))) {
      let i = [...r[0]].length - 1, o, a, p = i, u = this.rules.inline.delRDelim, d = xe(this, t2), k = t2.length - e.length + i;
      if (d < k) return;
      t2 = t2.slice(-1 * e.length + i);
      let g = d - k;
      for (u.lastIndex = 0; (r = u.exec(t2)) !== null && !(r.index > g); ) {
        if (o = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !o || (a = [...o].length, a !== i)) continue;
        if (r[3] || r[4]) {
          p += a;
          continue;
        }
        if (p -= a, p > 0) continue;
        a = Math.min(a, a + p);
        let c = [...r[0]][0].length, O = e.slice(0, i + r.index + c + a), m = O.slice(i, -i);
        return { type: "del", raw: O, text: m, tokens: this.lexer.inlineTokens(m) };
      }
    }
  }
  autolink(e) {
    if (e.charCodeAt(0) !== 60) return;
    let t2 = this.rules.inline.autolink.exec(e);
    if (t2) {
      let n, r;
      return t2[2] === "@" ? (n = t2[1], r = "mailto:" + n) : (n = t2[1], r = n), { type: "link", raw: t2[0], text: n, href: r, autolink: !0, tokens: [{ type: "text", raw: n, text: n }] };
    }
  }
  url(e) {
    let t2;
    if (t2 = this.rules.inline.url.exec(e)) {
      let n, r;
      if (t2[2] === "@") n = t2[0], r = "mailto:" + n;
      else {
        let s;
        do
          s = t2[0], t2[0] = this.rules.inline._backpedal.exec(t2[0])?.[0] ?? "";
        while (s !== t2[0]);
        n = t2[0], t2[1] === "www." ? r = "http://" + t2[0] : r = t2[0];
      }
      return { type: "link", raw: t2[0], text: n, href: r, autolink: !0, tokens: [{ type: "text", raw: n, text: n }] };
    }
  }
  inlineText(e) {
    let t2 = this.rules.inline.text.exec(e);
    if (t2) {
      let n = this.lexer.state.inRawBlock;
      return { type: "text", raw: t2[0], text: n ? t2[0] : st(t2[0]), escaped: n };
    }
  }
}, y = class l {
  tokens;
  options;
  state;
  inlineQueue;
  tokenizer;
  constructor(e) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || $, this.options.tokenizer = this.options.tokenizer || new I(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: !1, inRawBlock: !1, linkEmitted: !1, linkParenPossible: !0, top: !0, inBlockquote: !1 };
    let t2 = { other: x, block: le.normal, inline: Y.normal };
    this.options.pedantic ? (t2.block = le.pedantic, t2.inline = Y.pedantic) : this.options.gfm && (t2.block = le.gfm, this.options.breaks ? t2.inline = Y.breaks : t2.inline = Y.gfm), this.tokenizer.rules = t2;
  }
  static get rules() {
    return { block: le, inline: Y };
  }
  static lex(e, t2) {
    return new l(t2).lex(e);
  }
  static lexInline(e, t2) {
    let n = new l(t2);
    return e.includes("\r") && (e = e.replace(x.carriageReturn, `
`)), n.inlineTokens(e);
  }
  lex(e) {
    e = e.replace(x.carriageReturn, `
`), this.blockTokens(e, this.tokens);
    for (let t2 = 0; t2 < this.inlineQueue.length; t2++) {
      let n = this.inlineQueue[t2];
      this.state.inRawBlock = !1, this.inlineTokens(n.src, n.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(e, t2 = [], n = !1) {
    this.tokenizer.lexer = this;
    let r = this.state.lastToken;
    this.options.pedantic && (e = e.replace(x.tabCharGlobal, "    ").replace(x.spaceLine, ""));
    let s = 1 / 0, i, o = this.options.gfm && !this.options.pedantic && this.tokenizer.paragraph === I.prototype.paragraph;
    for (; e; ) {
      if (e.length < s) s = e.length;
      else {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
      this.state.lastToken = t2.at(-1);
      let a;
      if (this.options.extensions?.block?.some((u) => (a = u.call({ lexer: this }, e, t2)) ? (e = e.substring(a.raw.length), t2.push(a), !0) : !1)) continue;
      if (a = this.tokenizer.space(e)) {
        e = e.substring(a.raw.length);
        let u = t2.at(-1);
        a.raw.length === 1 && u !== void 0 ? u.raw += `
` : t2.push(a);
        continue;
      }
      if (a = this.tokenizer.code(e)) {
        e = e.substring(a.raw.length);
        let u = t2.at(-1);
        u?.type === "paragraph" || u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + a.raw, u.text += `
` + a.text, this.inlineQueue.at(-1).src = u.text) : t2.push(a);
        continue;
      }
      if (a = this.tokenizer.fences(e)) {
        e = e.substring(a.raw.length), t2.push(a);
        continue;
      }
      if (a = this.tokenizer.heading(e)) {
        e = e.substring(a.raw.length), t2.push(a);
        continue;
      }
      if (a = this.tokenizer.hr(e)) {
        e = e.substring(a.raw.length), t2.push(a);
        continue;
      }
      if (a = this.tokenizer.blockquote(e)) {
        e = e.substring(a.raw.length), t2.push(a);
        continue;
      }
      if (a = this.tokenizer.list(e)) {
        e = e.substring(a.raw.length), t2.push(a);
        continue;
      }
      if (a = this.tokenizer.html(e)) {
        e = e.substring(a.raw.length), t2.push(a);
        continue;
      }
      if (a = this.tokenizer.def(e)) {
        e = e.substring(a.raw.length);
        let u = t2.at(-1);
        u?.type === "paragraph" || u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + a.raw, u.text += `
` + a.raw, this.inlineQueue.at(-1).src = u.text) : (this.tokens.links[a.tag] || (this.tokens.links[a.tag] = { href: a.href, title: a.title }), t2.push(a));
        continue;
      }
      if (a = this.tokenizer.table(e)) {
        e = e.substring(a.raw.length), t2.push(a);
        continue;
      }
      if (a = this.tokenizer.lheading(e)) {
        e = e.substring(a.raw.length), t2.push(a);
        continue;
      }
      let p = e;
      if (this.options.extensions?.startBlock) {
        let u = 1 / 0, d = e.slice(1), k;
        this.options.extensions.startBlock.forEach((g) => {
          k = g.call({ lexer: this }, d), typeof k == "number" && k >= 0 && (u = Math.min(u, k));
        }), u < 1 / 0 && u >= 0 && (p = e.substring(0, u + 1));
      }
      if (this.state.top && (a = this.tokenizer.paragraph(p))) {
        let u = t2.at(-1);
        (n || u === i && o) && u?.type === "paragraph" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + a.raw, u.text += `
` + a.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = u.text, i = u) : (t2.push(a), i = a), n = p.length !== e.length, e = e.substring(a.raw.length);
        continue;
      }
      if (a = this.tokenizer.text(e)) {
        e = e.substring(a.raw.length);
        let u = t2.at(-1);
        u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + a.raw, u.text += `
` + a.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = u.text) : t2.push(a);
        continue;
      }
      if (e) {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
    }
    return this.state.top = !0, this.state.lastToken = r, t2;
  }
  inline(e, t2 = []) {
    return this.inlineQueue.push({ src: e, tokens: t2 }), t2;
  }
  linkInText(e) {
    if (!e.includes("[")) return !1;
    let t2 = this.tokenizer.rules.inline.link;
    for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t2.test(n[0]) && e.charAt(n.index - 1) !== "!") return !0;
    for (let n of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
      let r = n[0], s = r.lastIndexOf("[");
      if (!(r.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, te(r.slice(s + 1, -1), this.options.pedantic))) && !(s > 1 && this.linkInText(r.slice(1, s - 1)))) return !0;
    }
    return !1;
  }
  inlineTokens(e, t2 = []) {
    this.tokenizer.lexer = this;
    let n = this.state.linkParenPossible;
    this.state.linkParenPossible = e.includes(")");
    try {
      return this.#t(e, t2);
    } finally {
      this.state.linkParenPossible = n;
    }
  }
  #t(e, t2) {
    let n = e.includes("*") || e.includes("_") || e.includes("~"), r = n || this.options.hooks?.emStrongMask || this.tokenizer.emStrong !== I.prototype.emStrong || this.tokenizer.del !== I.prototype.del ? this.#r(e) : e;
    if (!n) return this.#e(e, r, t2);
    it(this.tokenizer, r);
    try {
      return this.#e(e, r, t2);
    } finally {
      ot(this.tokenizer);
    }
  }
  #e(e, t2, n) {
    let r = !1, s = "", i = 1 / 0;
    for (; e; ) {
      if (e.length < i) i = e.length;
      else {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
      r || (s = ""), r = !1;
      let o;
      if (this.options.extensions?.inline?.some((u) => (o = u.call({ lexer: this }, e, n)) ? (e = e.substring(o.raw.length), n.push(o), !0) : !1)) continue;
      if (o = this.tokenizer.escape(e)) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      if (o = this.tokenizer.tag(e)) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      if (o = this.tokenizer.link(e)) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      if (o = this.tokenizer.reflink(e, this.tokens.links)) {
        e = e.substring(o.raw.length);
        let u = n.at(-1);
        o.type === "text" && u?.type === "text" ? (u.raw += o.raw, u.text += o.text) : n.push(o);
        continue;
      }
      let a = e[0];
      if (a === "*" || a === "_") {
        let u = t2.length - e.length;
        if (fe(this.tokenizer, t2, a) <= u) {
          let k = 1;
          for (; k < e.length && e.charCodeAt(k) === a.charCodeAt(0); ) k++;
          let g = e.substring(0, k), c = n.at(-1);
          c?.type === "text" && !!c.escaped === this.state.inRawBlock ? (c.raw += g, c.text += g) : n.push({ type: "text", raw: g, text: g, escaped: this.state.inRawBlock }), e = e.substring(k), s = a, r = !0;
          continue;
        }
      } else if (a === "~") {
        let u = t2.length - e.length;
        if (xe(this.tokenizer, t2) <= u) {
          let k = 1;
          for (; k < e.length && e.charCodeAt(k) === 126; ) k++;
          let g = e.substring(0, k), c = n.at(-1);
          c?.type === "text" && !!c.escaped === this.state.inRawBlock ? (c.raw += g, c.text += g) : n.push({ type: "text", raw: g, text: g, escaped: this.state.inRawBlock }), e = e.substring(k), s = a, r = !0;
          continue;
        }
      }
      if (o = this.tokenizer.emStrong(e, t2, s)) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      if (o = this.tokenizer.codespan(e)) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      if (o = this.tokenizer.br(e)) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      if (o = this.tokenizer.del(e, t2, s)) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      if (o = this.tokenizer.autolink(e)) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      if (!this.state.inLink && (o = this.tokenizer.url(e))) {
        e = e.substring(o.raw.length), n.push(o);
        continue;
      }
      let p = e;
      if (this.options.extensions?.startInline) {
        let u = 1 / 0, d = e.slice(1), k;
        this.options.extensions.startInline.forEach((g) => {
          k = g.call({ lexer: this }, d), typeof k == "number" && k >= 0 && (u = Math.min(u, k));
        }), u < 1 / 0 && u >= 0 && (p = e.substring(0, u + 1));
      }
      if (o = this.tokenizer.inlineText(p)) {
        e = e.substring(o.raw.length), o.raw.slice(-1) !== "_" && (s = o.raw.slice(-1)), r = !0;
        let u = n.at(-1);
        u?.type === "text" ? (u.raw += o.raw, u.text += o.text) : n.push(o);
        continue;
      }
      if (e) {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
    }
    return n;
  }
  #n(e, t2) {
    let { blockSkip: n, tag: r, autolink: s } = this.tokenizer.rules.inline, i = "", o = 0, a;
    for (n.lastIndex = 0; a = n.exec(e); ) {
      let p = a.index + (a[2] ? a[2].length : 0), u = a.index + a[0].length;
      if (e.charAt(p) === "<") {
        let d = t2.slice(p), k = r.exec(d) || s.exec(d);
        if (!k) {
          n.lastIndex = p + 1;
          continue;
        }
        u = p + k[0].length, n.lastIndex = u;
      }
      i += e.slice(o, p) + "[" + "a".repeat(u - p - 2) + "]", o = u;
    }
    return i + e.slice(o);
  }
  #r(e) {
    let t2 = e;
    if (this.tokens.links && e.includes("[")) {
      let n = this.tokenizer.rules.inline.reflinkSearch, r = (s) => {
        let i = s.lastIndexOf("[");
        if (!Object.hasOwn(this.tokens.links, te(s.slice(i + 1, -1), this.options.pedantic))) return s;
        if (i > 1 && s.charAt(0) !== "!") {
          let o = s.slice(1, i - 1);
          if (this.linkInText(o)) return "[" + o.replace(n, r) + "][" + "a".repeat(s.length - i - 2) + "]";
        }
        return "[" + "a".repeat(s.length - 2) + "]";
      };
      t2 = t2.replace(n, r);
    }
    return t2 = t2.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (n, r, s) => s ? "+".repeat(n.length) : r ? r + n.slice(r.length, -r.length).replace(/`/g, "+") + r : n), t2 = this.#n(t2, e), t2 = this.options.hooks?.emStrongMask?.call({ lexer: this }, t2) ?? t2, t2;
  }
  infiniteLoopError(e) {
    let t2 = "Infinite loop on byte: " + e;
    if (this.options.silent) console.error(t2);
    else throw new Error(t2);
  }
};
function Be(l3, e = !1) {
  let t2;
  for (let n = 0; n < l3.length; n++) {
    let r = l3[n], s = r;
    if (r.type === "codespan" || r.type === "escape" || e && r.type === "text") {
      let i = P(r.text, !0);
      i !== r.text && (s = { ...r, text: i });
    } else if (r.type === "link" && r.autolink) {
      let i = P(r.text, !0), o = r.tokens, a = o && (o.length === 1 && o[0].type === "text" && o[0].text === r.text ? i !== r.text ? [{ ...o[0], text: i }] : o : Be(o, !0));
      (i !== r.text || a !== o) && (s = a !== o ? { ...r, text: i, tokens: a } : { ...r, text: i });
    } else if ("tokens" in r && r.tokens) {
      let i = Be(r.tokens, e);
      i !== r.tokens && (s = { ...r, tokens: i });
    }
    s !== r ? (t2 || (t2 = l3.slice(0, n)), t2.push(s)) : t2 && t2.push(r);
  }
  return t2 || l3;
}
var D = class {
  options;
  parser;
  constructor(e) {
    this.options = e || $;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t2, escaped: n }) {
    let r = (t2 || "").trim().match(x.notSpaceStart)?.[0], s = e ? e.replace(x.endingNewline, "") + `
` : "";
    return r ? '<pre><code class="language-' + P(r) + '">' + (n ? s : P(s, !0)) + `</code></pre>
` : "<pre><code>" + (n ? s : P(s, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: e }) {
    return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
  }
  html({ text: e }) {
    return e;
  }
  def(e) {
    return "";
  }
  heading({ tokens: e, depth: t2 }) {
    return `<h${t2}>${this.parser.parseInline(e)}</h${t2}>
`;
  }
  hr(e) {
    return `<hr>
`;
  }
  list(e) {
    let t2 = e.ordered, n = e.start, r = "";
    for (let o = 0; o < e.items.length; o++) {
      let a = e.items[o];
      r += this.listitem(a);
    }
    let s = t2 ? "ol" : "ul", i = t2 && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + s + i + `>
` + r + "</" + s + `>
`;
  }
  listitem(e) {
    return `<li>${this.parser.parse(e.tokens)}</li>
`;
  }
  checkbox({ checked: e }) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
  }
  paragraph({ tokens: e }) {
    return `<p>${this.parser.parseInline(e)}</p>
`;
  }
  table(e) {
    let t2 = "", n = "";
    for (let s = 0; s < e.header.length; s++) n += this.tablecell(e.header[s]);
    t2 += this.tablerow({ text: n });
    let r = "";
    for (let s = 0; s < e.rows.length; s++) {
      let i = e.rows[s];
      n = "";
      for (let o = 0; o < i.length; o++) n += this.tablecell(i[o]);
      r += this.tablerow({ text: n });
    }
    return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + t2 + `</thead>
` + r + `</table>
`;
  }
  tablerow({ text: e }) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e) {
    let t2 = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
    return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t2 + `</${n}>
`;
  }
  strong({ tokens: e }) {
    return `<strong>${this.parser.parseInline(e)}</strong>`;
  }
  em({ tokens: e }) {
    return `<em>${this.parser.parseInline(e)}</em>`;
  }
  codespan({ text: e }) {
    return `<code>${P(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t2, text: n, tokens: r, autolink: s }) {
    let i = s ? P(n, !0) : this.parser.parseInline(r), o = Ae(e);
    if (o === null) return i;
    e = P(o, s);
    let a = '<a href="' + e + '"';
    return t2 && (a += ' title="' + P(t2) + '"'), a += ">" + i + "</a>", a;
  }
  image({ href: e, title: t2, text: n, tokens: r }) {
    r && (n = this.parser.parseInline(Be(r), this.parser.textRenderer));
    let s = Ae(e);
    if (s === null) return P(n);
    e = s;
    let i = `<img src="${P(e)}" alt="${P(n)}"`;
    return t2 && (i += ` title="${P(t2)}"`), i += ">", i;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : P(e.text);
  }
}, j = class {
  parser;
  strong({ text: e, tokens: t2 }) {
    return t2 ? this.parser.parseInline(t2, this) : e;
  }
  em({ text: e, tokens: t2 }) {
    return t2 ? this.parser.parseInline(t2, this) : e;
  }
  codespan({ text: e }) {
    return e;
  }
  del({ text: e, tokens: t2 }) {
    return t2 ? this.parser.parseInline(t2, this) : e;
  }
  html({ text: e }) {
    return e;
  }
  text({ text: e }) {
    return e;
  }
  link({ text: e, tokens: t2 }) {
    return t2 ? this.parser.parseInline(t2, this) : e;
  }
  image({ text: e, tokens: t2 }) {
    return t2 ? this.parser.parseInline(t2, this) : e;
  }
  br() {
    return `
`;
  }
  checkbox({ raw: e }) {
    return e;
  }
}, S = class l2 {
  options;
  renderer;
  textRenderer;
  constructor(e) {
    this.options = e || $, this.options.renderer = this.options.renderer || new D(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new j(), this.textRenderer.parser = this;
  }
  static parse(e, t2) {
    return new l2(t2).parse(e);
  }
  static parseInline(e, t2) {
    return new l2(t2).parseInline(e);
  }
  parse(e) {
    this.renderer.parser = this;
    let t2 = "";
    for (let n = 0; n < e.length; n++) {
      let r = e[n], s = this.options.extensions?.renderers;
      if (s && Object.hasOwn(s, r.type) && s[r.type]) {
        let o = r, a = s[o.type].call({ parser: this }, o);
        if (a !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "checkbox", "html", "def", "paragraph", "text"].includes(o.type)) {
          t2 += a === !1 ? "" : a ?? "";
          continue;
        }
      }
      let i = r;
      switch (i.type) {
        case "space": {
          t2 += this.renderer.space(i);
          break;
        }
        case "hr": {
          t2 += this.renderer.hr(i);
          break;
        }
        case "heading": {
          t2 += this.renderer.heading(i);
          break;
        }
        case "code": {
          t2 += this.renderer.code(i);
          break;
        }
        case "table": {
          t2 += this.renderer.table(i);
          break;
        }
        case "blockquote": {
          t2 += this.renderer.blockquote(i);
          break;
        }
        case "list": {
          t2 += this.renderer.list(i);
          break;
        }
        case "checkbox": {
          t2 += this.renderer.checkbox(i);
          break;
        }
        case "html": {
          t2 += this.renderer.html(i);
          break;
        }
        case "def": {
          t2 += this.renderer.def(i);
          break;
        }
        case "paragraph": {
          t2 += this.renderer.paragraph(i);
          break;
        }
        case "text": {
          t2 += this.renderer.text(i);
          break;
        }
        default: {
          let o = 'Token with "' + i.type + '" type was not found.';
          if (this.options.silent) return console.error(o), "";
          throw new Error(o);
        }
      }
    }
    return t2;
  }
  parseInline(e, t2 = this.renderer) {
    t2.parser = this;
    let n = "";
    for (let r = 0; r < e.length; r++) {
      let s = e[r], i = this.options.extensions?.renderers;
      if (i && Object.hasOwn(i, s.type) && i[s.type]) {
        let a = i[s.type].call({ parser: this }, s);
        if (a !== !1 || !["escape", "html", "link", "image", "checkbox", "strong", "em", "codespan", "br", "del", "text"].includes(s.type)) {
          n += a === !1 ? "" : a ?? "";
          continue;
        }
      }
      let o = s;
      switch (o.type) {
        case "escape": {
          n += t2.text(o);
          break;
        }
        case "html": {
          n += t2.html(o);
          break;
        }
        case "link": {
          n += t2.link(o);
          break;
        }
        case "image": {
          n += t2.image(o);
          break;
        }
        case "checkbox": {
          n += t2.checkbox(o);
          break;
        }
        case "strong": {
          n += t2.strong(o);
          break;
        }
        case "em": {
          n += t2.em(o);
          break;
        }
        case "codespan": {
          n += t2.codespan(o);
          break;
        }
        case "br": {
          n += t2.br(o);
          break;
        }
        case "del": {
          n += t2.del(o);
          break;
        }
        case "text": {
          n += t2.text(o);
          break;
        }
        default: {
          let a = 'Token with "' + o.type + '" type was not found.';
          if (this.options.silent) return console.error(a), "";
          throw new Error(a);
        }
      }
    }
    return n;
  }
}, z = class {
  options;
  block;
  constructor(e) {
    this.options = e || $;
  }
  static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
  static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
  preprocess(e) {
    return e;
  }
  postprocess(e) {
    return e;
  }
  processAllTokens(e) {
    return e;
  }
  emStrongMask(e) {
    return e;
  }
  provideLexer(e = this.block) {
    return e ? y.lex : y.lexInline;
  }
  provideParser(e = this.block) {
    return e ? S.parse : S.parseInline;
  }
};
function F(l3, e) {
  if (Array.isArray(e)) for (let t2 = 0; t2 < e.length; t2++) l3.push(e[t2]);
  else l3.push(e);
}
var ue = class {
  defaults = X();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = S;
  Renderer = D;
  TextRenderer = j;
  Lexer = y;
  Tokenizer = I;
  Hooks = z;
  constructor(...e) {
    this.use(...e);
  }
  walkTokens(e, t2) {
    let n = [];
    for (let r of e) switch (F(n, t2.call(this, r)), r.type) {
      case "table": {
        let s = r;
        for (let i of s.header) F(n, this.walkTokens(i.tokens, t2));
        for (let i of s.rows) for (let o of i) F(n, this.walkTokens(o.tokens, t2));
        break;
      }
      case "list": {
        let s = r;
        F(n, this.walkTokens(s.items, t2));
        break;
      }
      default: {
        let s = r;
        this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach((i) => {
          if (s[i]) {
            let o = s[i].flat(1 / 0);
            F(n, this.walkTokens(o, t2));
          }
        }) : s.tokens && F(n, this.walkTokens(s.tokens, t2));
      }
    }
    return n;
  }
  use(...e) {
    let t2 = this.defaults.extensions || { renderers: /* @__PURE__ */ Object.create(null), childTokens: /* @__PURE__ */ Object.create(null) };
    return e.forEach((n) => {
      let r = { ...n };
      if (r.async = this.defaults.async || r.async || !1, n.extensions && (n.extensions.forEach((s) => {
        if (!s.name) throw new Error("extension name required");
        if ("renderer" in s && s.renderer) {
          let i = s.renderer, o = t2.renderers[s.name];
          o ? t2.renderers[s.name] = function(...a) {
            let p = i.apply(this, a);
            return p === !1 && (p = o.apply(this, a)), p;
          } : t2.renderers[s.name] = i;
        }
        if ("tokenizer" in s && s.tokenizer) {
          if (!s.level || s.level !== "block" && s.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
          let i = t2[s.level];
          i ? i.unshift(s.tokenizer) : t2[s.level] = [s.tokenizer], s.start && (s.level === "block" ? t2.startBlock ? t2.startBlock.push(s.start) : t2.startBlock = [s.start] : s.level === "inline" && (t2.startInline ? t2.startInline.push(s.start) : t2.startInline = [s.start]));
        }
        "childTokens" in s && s.childTokens && (t2.childTokens[s.name] = s.childTokens);
      }), r.extensions = t2), n.renderer) {
        let s = this.defaults.renderer || new D(this.defaults);
        for (let i in n.renderer) {
          if (!(i in s)) throw new Error(`renderer '${i}' does not exist`);
          if (["options", "parser"].includes(i)) continue;
          let o = i, a = n.renderer[o];
          if (a === void 0) continue;
          let p = s[o];
          s[o] = (...u) => {
            let d = a.apply(s, u);
            return d === !1 && (d = p.apply(s, u)), d === !1 ? "" : d ?? "";
          };
        }
        r.renderer = s;
      }
      if (n.tokenizer) {
        let s = this.defaults.tokenizer || new I(this.defaults);
        for (let i in n.tokenizer) {
          if (!(i in s)) throw new Error(`tokenizer '${i}' does not exist`);
          if (["options", "rules", "lexer"].includes(i)) continue;
          let o = i, a = n.tokenizer[o];
          if (a === void 0) continue;
          let p = s[o];
          s[o] = (...u) => {
            let d = a.apply(s, u);
            return d === !1 && (d = p.apply(s, u)), d;
          };
        }
        r.tokenizer = s;
      }
      if (n.hooks) {
        let s = this.defaults.hooks || new z();
        for (let i in n.hooks) {
          if (!(i in s)) throw new Error(`hook '${i}' does not exist`);
          if (["options", "block"].includes(i)) continue;
          let o = i, a = n.hooks[o];
          if (a === void 0) continue;
          let p = s[o];
          if (z.passThroughHooks.has(i)) {
            let u = z.passThroughHooksRespectAsync.has(i);
            s[o] = function(d) {
              let k = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? this.lexer?.options?.hooks : void 0 : void 0) ?? s;
              if (u && k.options.async) return (async () => {
                let c = await a.call(k, d);
                return p.call(k, c);
              })();
              let g = a.call(k, d);
              return p.call(k, g);
            };
          } else s[o] = function(...u) {
            let d = this && typeof this == "object" && this.options ? this : s;
            if (d.options.async) return (async () => {
              let g = await a.apply(d, u);
              return g === !1 && (g = await p.apply(d, u)), g;
            })();
            let k = a.apply(d, u);
            return k === !1 && (k = p.apply(d, u)), k;
          };
        }
        r.hooks = s;
      }
      if (n.walkTokens) {
        let s = this.defaults.walkTokens, i = n.walkTokens;
        r.walkTokens = function(o) {
          let a = [];
          return F(a, i.call(this, o)), s && F(a, s.call(this, o)), a;
        };
      }
      this.defaults = { ...this.defaults, ...r };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t2) {
    return y.lex(e, t2 ?? this.defaults);
  }
  parser(e, t2) {
    return S.parse(e, t2 ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, r) => {
      let s = { ...r }, i = { ...this.defaults, ...s }, o = this.onError(!!i.silent, !!i.async);
      if (this.defaults.async === !0 && s.async === !1) return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null) return o(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string") return o(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      if (i.hooks && ((i.async || i.hooks !== this.defaults.hooks) && Object.getPrototypeOf(i.hooks) === z.prototype && (i.hooks = Object.assign(Object.create(z.prototype), i.hooks)), i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
        let a = i.hooks ? await i.hooks.preprocess(n) : n, u = await (i.hooks ? await i.hooks.provideLexer(e) : e ? y.lex : y.lexInline)(a, i), d = i.hooks ? await i.hooks.processAllTokens(u) : u;
        i.walkTokens && await Promise.all(this.walkTokens(d, i.walkTokens));
        let g = await (i.hooks ? await i.hooks.provideParser(e) : e ? S.parse : S.parseInline)(d, i);
        return i.hooks ? await i.hooks.postprocess(g) : g;
      })().catch(o);
      try {
        i.hooks && (n = i.hooks.preprocess(n));
        let p = (i.hooks ? i.hooks.provideLexer(e) : e ? y.lex : y.lexInline)(n, i);
        i.hooks && (p = i.hooks.processAllTokens(p)), i.walkTokens && this.walkTokens(p, i.walkTokens);
        let d = (i.hooks ? i.hooks.provideParser(e) : e ? S.parse : S.parseInline)(p, i);
        return i.hooks && (d = i.hooks.postprocess(d)), d;
      } catch (a) {
        return o(a);
      }
    };
  }
  onError(e, t2) {
    return (n) => {
      let r = n instanceof Error ? n : new Error(String(n)), s = r.message + `
Please report this to https://github.com/markedjs/marked.`;
      if (e) {
        let i = "<p>An error occurred:</p><pre>" + P(s, !0) + "</pre>";
        return t2 ? Promise.resolve(i) : i;
      }
      try {
        r.message = s;
      } catch {
      }
      if (t2) return Promise.reject(r);
      throw r;
    };
  }
}, U = new ue();
function T(l3, e) {
  return U.parse(l3, e);
}
function xn(l3, e) {
  return U.parseInline(l3, e);
}
T.options = T.setOptions = function(l3) {
  return U.setOptions(l3), T.defaults = U.defaults, Oe(T.defaults), T;
};
T.getDefaults = X;
T.defaults = $;
function mn(...l3) {
  return U.use(...l3), T.defaults = U.defaults, Oe(T.defaults), T;
}
T.use = mn;
T.walkTokens = function(l3, e) {
  return U.walkTokens(l3, e);
};
T.parseInline = xn;
T.Parser = S;
T.parser = S.parse;
T.Renderer = D;
T.TextRenderer = j;
T.Lexer = y;
T.lexer = y.lex;
T.Tokenizer = I;
T.Hooks = z;
T.parse = T;
var lr = T.options, ur = T.setOptions, pr = T.walkTokens, cr = T.parseInline;
var dr = S.parse, gr = y.lex;

// app/src/markdown-io.ts
var PERSIAN_DIGITS = /[۰-۹٠-٩]/g, latinDigit = (d) => String(d.charCodeAt(0) - (d >= "\u06F0" ? 1776 : 1632));
function latinDigits(text2) {
  return text2.replace(PERSIAN_DIGITS, latinDigit);
}
function normalizeListNumbers(md) {
  let fence = null;
  return md.split(`
`).map((line) => {
    let open = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    return open ? (fence ? open[0] === fence[0] && open.length >= fence.length && (fence = null) : fence = open, line) : fence ? line : line.replace(
      /^(\s*(?:>\s*)*)([۰-۹٠-٩]{1,9})([.)])(?=\s)/,
      (_, lead, number, dot) => lead + latinDigits(number) + dot
    );
  }).join(`
`);
}
function sameMarks(a = [], b = []) {
  return JSON.stringify(a) === JSON.stringify(b);
}
function tidy(nodes) {
  let out = [];
  for (let node of nodes) {
    if (node.type === "text" && !node.text) continue;
    let last = out[out.length - 1];
    node.type === "text" && last?.type === "text" && sameMarks(last.marks, node.marks) ? last.text += node.text : out.push(node);
  }
  return out;
}
function text(value, marks) {
  let out = [];
  return value.split(`
`).forEach((part, index) => {
    index && out.push({ type: "hardBreak" }), part && out.push({
      type: "text",
      text: part,
      ...marks.length ? { marks: marks.map((m) => ({ ...m })) } : {}
    });
  }), out;
}
function safeHref(href) {
  let scheme2 = /^([a-z][a-z0-9+.-]*):/i.exec(href.trim())?.[1];
  return !scheme2 || /^(https?|mailto|tel)$/i.test(scheme2);
}
function inline(tokens2 = [], marks = []) {
  let out = [], add = (type) => [...marks, { type }];
  for (let token of tokens2)
    switch (token.type) {
      case "text":
      case "escape": {
        let t2 = token;
        t2.tokens?.length ? out.push(...inline(t2.tokens, marks)) : out.push(...text(t2.text, marks));
        break;
      }
      case "strong":
        out.push(...inline(token.tokens, add("bold")));
        break;
      case "em":
        out.push(...inline(token.tokens, add("italic")));
        break;
      case "del":
        out.push(...inline(token.tokens, add("strike")));
        break;
      case "codespan":
        out.push(...text(token.text, [{ type: "code" }]));
        break;
      case "br":
        out.push({ type: "hardBreak" });
        break;
      case "link": {
        let link = token;
        /^[[<]/.test(link.raw) ? safeHref(link.href) ? out.push(
          ...inline(link.tokens, [
            ...marks,
            { type: "link", attrs: { href: link.href } }
          ])
        ) : out.push(...inline(link.tokens, marks)) : out.push(...text(link.raw, marks));
        break;
      }
      case "image":
        out.push(...text(token.text, marks));
        break;
      default:
        out.push(...text(token.raw, marks));
    }
  return out;
}
function paragraph(content) {
  let tidied = tidy(content);
  return tidied.length ? { type: "paragraph", content: tidied } : { type: "paragraph" };
}
function rawParagraphs(raw) {
  return raw.trim().split(/\n{2,}/).filter(Boolean).map((part) => paragraph(text(part, [])));
}
function blocks(tokens2) {
  let out = [];
  for (let token of tokens2)
    switch (token.type) {
      case "space":
      case "def":
        break;
      case "heading": {
        let heading = token, content = tidy(inline(heading.tokens));
        out.push({
          type: "heading",
          attrs: { level: Math.min(6, heading.depth) },
          ...content.length ? { content } : {}
        });
        break;
      }
      case "paragraph":
        out.push(paragraph(inline(token.tokens)));
        break;
      case "text": {
        let t2 = token;
        out.push(paragraph(t2.tokens ? inline(t2.tokens) : text(t2.text, [])));
        break;
      }
      case "blockquote": {
        let content = blocks(token.tokens);
        out.push({
          type: "blockquote",
          content: content.length ? content : [{ type: "paragraph" }]
        });
        break;
      }
      case "code": {
        let code = token.text;
        out.push({
          type: "codeBlock",
          ...code ? { content: [{ type: "text", text: code }] } : {}
        });
        break;
      }
      case "hr":
        out.push({ type: "horizontalRule" });
        break;
      case "list": {
        let list = token, items = list.items.map((item) => {
          let content = blocks(item.tokens);
          return content[0]?.type !== "paragraph" && content.unshift({ type: "paragraph" }), { type: "listItem", content };
        }), start2 = Number(list.start) || 1;
        out.push(
          list.ordered ? {
            type: "orderedList",
            ...start2 !== 1 ? { attrs: { start: start2 } } : {},
            content: items
          } : { type: "bulletList", content: items }
        );
        break;
      }
      default:
        out.push(...rawParagraphs(token.raw));
    }
  return out;
}
function parseMarkdown(md) {
  let tokens2 = y.lex(normalizeListNumbers(md.replace(/\r\n?/g, `
`)), {
    gfm: !0
  }), content = blocks(tokens2);
  return {
    type: "doc",
    content: content.length ? content : [{ type: "paragraph" }]
  };
}
function looksLikeMarkdown(input) {
  let lines = input.replace(/\r\n?/g, `
`).split(`
`), count = (pattern) => lines.filter((line) => pattern.test(line)).length;
  return !!(count(/^#{1,6}[ \t]+\S/) >= 1 || count(/^\s{0,3}(```|~~~)/) >= 2 || count(/^\s{0,3}>[ \t]?\S/) >= 1 && lines.length > 1 || count(/^\s*[*+][ \t]+\S/) >= 2 || count(/^\s*[0-9۰-۹٠-٩]{1,9}[.)][ \t]+\S/) >= 2 || (input.match(/\*\*[^*\n]+\*\*/g) ?? []).length >= 2 || /\[[^\]\n]+\]\((<[^>\n]+>|[^)\s]+)\)/.test(input));
}
function markdownSlice(schema, md) {
  return Slice.maxOpen(schema.nodeFromJSON(parseMarkdown(md)).content);
}
function pastesAsMarkdown(text2, html) {
  return !text2 || !looksLikeMarkdown(text2) ? !1 : !RICH_HTML.test(html) && !/\bdata-pm-slice=/.test(html);
}
var RICH_HTML = /<(h[1-6]|ul|ol|li|strong|b|em|i|s|del|a|blockquote|table)\b/i;
function pasteMarkdown(view, event) {
  let data = event.clipboardData, md = data?.getData("text/plain") ?? "";
  return !pastesAsMarkdown(md, data?.getData("text/html") ?? "") || view.state.selection.$from.parent.type.spec.code ? !1 : (view.dispatch(
    view.state.tr.replaceSelection(markdownSlice(view.state.schema, md)).scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")
  ), !0);
}

// app/src/authorship.ts
var AI_MARK = "aiText", AI_META = "sarvAi", AiText = Mark2.create({
  name: AI_MARK,
  // Typing right after AI text is the writer's, not AI's.
  inclusive: !1,
  addAttributes() {
    return {
      by: {
        default: "",
        parseHTML: (element) => safeBy(element.getAttribute("data-ai")),
        renderHTML: (attrs) => ({ "data-ai": attrs.by ?? "" })
      }
    };
  },
  parseHTML() {
    return [{ tag: "span.ai-text[data-ai]" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", { ...HTMLAttributes, class: "ai-text" }, 0];
  },
  addProseMirrorPlugins() {
    return [authorshipPlugin(this.type)];
  }
});
function safeBy(value) {
  return value && /^[\p{L}\p{N} ().-]{1,40}$/u.test(value) ? value : "";
}
function authorshipPlugin(type) {
  let reading = null, pasted = null;
  return new Plugin({
    key: new PluginKey("sarvAuthorship"),
    props: {
      transformPastedText(text2) {
        return reading = "writer", text2;
      },
      transformPastedHTML(html) {
        return reading = /\bdata-pm-slice=/.test(html) ? "ai" : "writer", html;
      },
      // Last, for every paste and drop; a drag inside the editor reads no
      // clipboard at all.
      transformPasted(slice2) {
        return pasted = reading ?? "ai", reading = null, slice2;
      }
    },
    appendTransaction(transactions, old, state) {
      let verdict = pasted;
      transactions.some(isPaste) && (pasted = null);
      let ranges = humanRanges(transactions, old.selection, verdict);
      if (!ranges.length) return null;
      let tr2 = state.tr;
      for (let { from: from2, to } of ranges)
        state.doc.rangeHasMark(from2, to, type) && tr2.removeMark(from2, to, type);
      return tr2.steps.length ? tr2 : null;
    }
  });
}
function isPaste(tr2) {
  let event = tr2.getMeta("uiEvent");
  return event === "paste" || event === "drop";
}
function isHuman(tr2, pasted) {
  return !tr2.docChanged || tr2.getMeta(AI_META) || isHistoryTransaction(tr2) ? !1 : !isPaste(tr2) || pasted === "writer";
}
function humanRanges(transactions, selection, pasted) {
  let ranges = [];
  for (let tr2 of transactions) {
    ranges = ranges.map(({ from: from2, to }) => ({
      from: tr2.mapping.map(from2, 1),
      to: tr2.mapping.map(to, -1)
    })).filter(({ from: from2, to }) => to > from2);
    let before = selection;
    selection = tr2.selection, isHuman(tr2, pasted) && tr2.mapping.maps.forEach((map2, index) => {
      let rest = tr2.mapping.slice(index + 1);
      map2.forEach((oldFrom, oldTo, newFrom, newTo) => {
        if (newTo <= newFrom) return;
        let changed = index === 0 && !before.empty && before.from === oldFrom && before.to === oldTo ? { from: newFrom, to: newTo } : narrow(tr2, index, oldFrom, oldTo, newFrom, newTo);
        if (!changed) return;
        let from2 = rest.map(changed.from, 1), to = rest.map(changed.to, -1);
        to > from2 && ranges.push({ from: from2, to });
      });
    });
  }
  return ranges;
}
function flatText(doc3, from2, to) {
  let $from = doc3.resolve(from2);
  if (!$from.parent.isTextblock || to > $from.end()) return null;
  let text2 = doc3.textBetween(from2, to);
  return text2.length === to - from2 ? text2 : null;
}
function narrow(tr2, index, oldFrom, oldTo, newFrom, newTo) {
  let step = tr2.steps[index];
  if (!step.slice || step.gapFrom !== void 0 || oldTo === oldFrom)
    return { from: newFrom, to: newTo };
  let before = flatText(tr2.docs[index], oldFrom, oldTo), after = flatText(tr2.docs[index + 1] ?? tr2.doc, newFrom, newTo);
  if (before === null || after === null) return { from: newFrom, to: newTo };
  let start2 = 0;
  for (; start2 < before.length && start2 < after.length && before[start2] === after[start2]; )
    start2++;
  let end = 0;
  for (; end < before.length - start2 && end < after.length - start2 && before[before.length - 1 - end] === after[after.length - 1 - end]; )
    end++;
  start2 && /[\uD800-\uDBFF]/.test(after[start2 - 1]) && start2--, end && /[\uDC00-\uDFFF]/.test(after[after.length - end]) && end--;
  let from2 = newFrom + start2, to = newTo - end;
  return to > from2 ? { from: from2, to } : null;
}
function aiContent(content, by) {
  return content.map((node) => ({
    ...node,
    ...node.type === "text" ? {
      marks: [
        ...(node.marks ?? []).filter((mark) => mark.type !== AI_MARK),
        { type: AI_MARK, attrs: { by } }
      ]
    } : {},
    ...node.content ? { content: aiContent(node.content, by) } : {}
  }));
}
function insertAi(editor2, range, content, by) {
  return editor2.chain().focus().insertContentAt(range, aiContent(content, by)).setMeta(AI_META, !0).run();
}
var SPACE2 = /\s/u;
function authorshipShare(doc3) {
  let ai = 0, total = 0;
  doc3.descendants((node) => {
    if (!node.isText) return !0;
    let count = 0;
    for (let char of node.text) SPACE2.test(char) || count++;
    return total += count, node.marks.some((mark) => mark.type.name === AI_MARK) && (ai += count), !1;
  });
  let own = total ? Math.round((total - ai) / total * 100) : 100;
  return ai && ai < total && (own = Math.min(99, Math.max(1, own))), { ai, total, own };
}
function stripAi(json) {
  let { marks, content, ...rest } = json, kept = marks?.filter((mark) => mark.type !== AI_MARK);
  return {
    ...rest,
    ...kept?.length ? { marks: kept } : {},
    ...content ? { content: joinText(content.map(stripAi)) } : {}
  };
}
function joinText(nodes) {
  let out = [];
  for (let node of nodes) {
    let last = out[out.length - 1];
    node.type === "text" && last?.type === "text" && JSON.stringify(last.marks ?? []) === JSON.stringify(node.marks ?? []) ? out[out.length - 1] = { ...last, text: (last.text ?? "") + node.text } : out.push(node);
  }
  return out;
}

// app/src/ai-ink.ts
var HUE_START = 250, HUE_STEP = 4, ARRIVAL_MS = 1400, WORD_STEP_MS = 32, WORD_MS = 620, arrivals = 0, aiInkKey = new PluginKey("sarvAiInk"), SETTLED = "sarvAiSettled";
function wordsOf(text2) {
  let out = [];
  for (let match of text2.matchAll(/\S+/gu))
    out.push({ start: match.index, end: match.index + match[0].length });
  return out;
}
function hueOf(index) {
  return (HUE_START + index * HUE_STEP) % 360;
}
function stepFor(words) {
  return words <= 1 ? 0 : Math.min(WORD_STEP_MS, (ARRIVAL_MS - WORD_MS) / (words - 1));
}
function isAi(node) {
  return node.marks.some((mark) => mark.type.name === AI_MARK);
}
function inkDecorations(doc3, arrival) {
  let decorations = [], index = 0, arriving = 0, step = arrival ? stepFor(arrival.words) : 0;
  return doc3.descendants((node, pos) => {
    if (!node.isText) return !0;
    if (!isAi(node)) return !1;
    for (let { start: start2, end } of wordsOf(node.text)) {
      let from2 = pos + start2, to = pos + end, arrives = !!arrival && from2 >= arrival.from && to <= arrival.to, attrs = {
        class: arrives ? "ai-word ai-arrive" : "ai-word",
        style: `--h:${hueOf(index)}`
      };
      arrives && (attrs.style += `;--delay:${Math.round(arriving++ * step)}ms`), decorations.push(Decoration.inline(from2, to, attrs)), index++;
    }
    return !1;
  }), DecorationSet.create(doc3, decorations);
}
function insertedRange(tr2) {
  let from2 = 1 / 0, to = -1 / 0;
  return tr2.mapping.maps.forEach((map2, index) => {
    let rest = tr2.mapping.slice(index + 1);
    map2.forEach((_oldFrom, _oldTo, newFrom, newTo) => {
      newTo <= newFrom || (from2 = Math.min(from2, rest.map(newFrom, 1)), to = Math.max(to, rest.map(newTo, -1)));
    });
  }), to > from2 ? { from: from2, to } : null;
}
function countWords(doc3, from2, to) {
  return wordsOf(doc3.textBetween(from2, to, " ", " ")).length;
}
var reducedMotion = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, AiInk = Extension.create({
  name: "aiInk",
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: aiInkKey,
        state: {
          init: (_, { doc: doc3 }) => ({
            decorations: inkDecorations(doc3, null),
            arrival: null
          }),
          apply(tr2, value, _old, state) {
            let arrival = value.arrival;
            if (tr2.getMeta(SETTLED)) arrival = null;
            else if (arrival && tr2.docChanged) {
              let from2 = tr2.mapping.map(arrival.from, 1), to = tr2.mapping.map(arrival.to, -1);
              arrival = to > from2 ? { ...arrival, from: from2, to } : null;
            }
            if (tr2.getMeta(AI_META) && tr2.docChanged && !reducedMotion()) {
              let range = insertedRange(tr2);
              range && (arrival = {
                ...range,
                words: countWords(state.doc, range.from, range.to),
                id: ++arrivals
              });
            }
            return !tr2.docChanged && arrival === value.arrival ? value : {
              decorations: inkDecorations(state.doc, arrival),
              arrival
            };
          }
        },
        props: {
          decorations: (state) => aiInkKey.getState(state)?.decorations
        },
        view(view) {
          let timer, shown2 = null;
          return {
            update() {
              let arrival = aiInkKey.getState(view.state)?.arrival ?? null, fresh = !!arrival && arrival.id !== shown2?.id;
              if (shown2 = arrival, !arrival || !fresh) return;
              let dom = view.domAtPos(arrival.from).node;
              (dom.nodeType === 1 ? dom : dom.parentElement)?.scrollIntoView?.({
                block: "nearest",
                behavior: "smooth"
              }), clearTimeout(timer), timer = setTimeout(
                () => {
                  aiInkKey.getState(view.state)?.arrival && view.dispatch(
                    view.state.tr.setMeta(SETTLED, !0).setMeta("addToHistory", !1)
                  );
                },
                stepFor(arrival.words) * Math.max(0, arrival.words - 1) + WORD_MS + 80
              );
            },
            destroy() {
              clearTimeout(timer);
            }
          };
        }
      })
    ];
  }
});

// app/src/preview.ts
var MM = 96 / 25.4, PAGES = {
  A4: [210, 297],
  A5: [148, 210],
  Letter: [215.9, 279.4]
}, MARGINS = {
  narrow: 14,
  normal: 22,
  wide: 30
};
function pageGeometry(settings2) {
  let [w, h3] = PAGES[settings2.page], margin = MARGINS[settings2.margin] * MM, width = w * MM, height = h3 * MM;
  return {
    width,
    height,
    margin,
    textWidth: width - 2 * margin,
    textHeight: height - 2 * margin
  };
}
function pageCount(scrollWidth, textWidth, gap) {
  return Math.max(1, Math.round((scrollWidth + gap) / (textWidth + gap)));
}
var PERSIAN2 = "\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9", persianDigits2 = (n) => String(n).replace(/\d/g, (d) => PERSIAN2[+d]);
function cssString(text2) {
  return `"${text2.replace(/[\\"]/g, "\\$&").replace(/[\n\r\f]/g, " ")}"`;
}
function printVars(settings2, writeFont) {
  return {
    "--pv-font": settings2.font === "same" ? writeFont : fontStack(settings2.font),
    "--pv-size": `${settings2.size}pt`,
    "--pv-leading": String(settings2.leading),
    "--pv-align": settings2.justify ? "justify" : "start"
  };
}
var marginBoxes = () => "CSSMarginRule" in globalThis;
function pageRules(settings2, title, font, boxes = !0) {
  let [w, h3] = PAGES[settings2.page], margin = MARGINS[settings2.margin], box = (where, content) => `@${where}{content:${content};font-family:${font};font-size:9pt;color:#777}`;
  return [
    `@page{size:${w}mm ${h3}mm;margin:${margin}mm;`,
    boxes && settings2.header && title ? box("top-center", cssString(title)) : "",
    boxes && settings2.numbers ? box("bottom-center", "counter(page, persian)") : "",
    "}",
    "@page:first{@top-center{content:none}}"
  ].join("");
}
function paperCopy(source) {
  let copy2 = source.cloneNode(!0);
  return copy2.removeAttribute("contenteditable"), copy2.removeAttribute("role"), copy2.removeAttribute("aria-label"), copy2.removeAttribute("tabindex"), copy2.className = "pv-doc", copy2.querySelectorAll(".md-mark, .ProseMirror-widget, [data-dictation]").forEach((node) => node.remove()), copy2.querySelectorAll("[data-md]").forEach((node) => {
    node.removeAttribute("data-md");
  }), copy2.querySelectorAll("[contenteditable]").forEach((node) => node.removeAttribute("contenteditable")), copy2.querySelectorAll("[data-issue]").forEach((node) => {
    node.removeAttribute("data-issue"), node.classList.remove("sarv-issue", "is-active");
  }), copy2;
}
function createPreview(host) {
  let desk = el("div", { className: "pv-desk" }), count = el("span", { className: "pv-count", "aria-live": "polite" }), printButton = el(
    "button",
    { type: "button", className: "primary pv-print" },
    t("preview.save")
  );
  printButton.onclick = () => printNow();
  let tune = el(
    "button",
    {
      type: "button",
      className: "pv-tune",
      "aria-expanded": "false"
    },
    t("preview.page")
  ), form = el("div", { className: "pv-form", hidden: !0 });
  tune.onclick = () => {
    form.hidden = !form.hidden, tune.setAttribute("aria-expanded", String(!form.hidden)), form.hidden || renderForm();
  };
  let element = el(
    "aside",
    { className: "preview", "aria-label": t("preview.title"), hidden: !0 },
    el(
      "div",
      { className: "pv-head" },
      el(
        "div",
        { className: "pv-heading" },
        el("strong", {}, t("preview.title")),
        count
      ),
      tune,
      printButton,
      iconButton("close", t("preview.close"), () => host.onClose())
    ),
    form,
    desk
  ), save = (patch) => {
    host.save(patch), renderForm(), render4();
  };
  function renderForm() {
    let s = host.settings(), choice = (key4, label, options) => el(
      "div",
      { className: "pv-field" },
      el("span", {}, label),
      el(
        "div",
        { className: "segmented", role: "group", "aria-label": label },
        ...options.map(([value, text2]) => {
          let button = el(
            "button",
            { type: "button", "aria-pressed": String(s[key4] === value) },
            text2
          );
          return button.onclick = () => save({ [key4]: value }), button;
        })
      )
    ), range = (key4, label, min, max, step, show) => {
      let input = el("input", {
        type: "range",
        min,
        max,
        step,
        value: s[key4]
      }), out = el("output", {}, show(s[key4]));
      return input.oninput = () => {
        out.textContent = show(+input.value), host.save({ [key4]: +input.value }), scheduleRender(60);
      }, el(
        "label",
        { className: "pv-field" },
        el("span", {}, label, " ", out),
        input
      );
    }, faces = el(
      "select",
      { "aria-label": t("preview.font") },
      el(
        "option",
        { value: "same", selected: s.font === "same" },
        t("preview.font.same")
      ),
      ...FONTS.filter((font) => font.id !== "system").map(
        (font) => el(
          "option",
          { value: font.id, selected: s.font === font.id },
          t(`font.${font.id}`)
        )
      )
    );
    faces.onchange = () => save({ font: faces.value });
    let check2 = (key4, label) => {
      let box = el("input", { type: "checkbox", checked: s[key4] });
      return box.onchange = () => save({ [key4]: box.checked }), el("label", { className: "pv-check" }, box, label);
    }, controls = () => [...form.querySelectorAll("button, input, select")], focused = controls().indexOf(document.activeElement);
    form.replaceChildren(
      choice("page", t("preview.size"), [
        ["A4", "A4"],
        ["A5", "A5"],
        ["Letter", "Letter"]
      ]),
      choice("margin", t("preview.margin"), [
        ["narrow", t("preview.margin.narrow")],
        ["normal", t("preview.margin.normal")],
        ["wide", t("preview.margin.wide")]
      ]),
      el(
        "label",
        { className: "pv-field" },
        el("span", {}, t("preview.font")),
        faces
      ),
      el(
        "div",
        { className: "pv-pair" },
        range(
          "size",
          t("preview.textSize"),
          9,
          16,
          0.5,
          (n) => t("preview.points", { n: persianDigits2(n).replace(".", "\u066B") })
        ),
        range(
          "leading",
          t("preview.leading"),
          1.4,
          2.4,
          0.1,
          (n) => persianDigits2(+n.toFixed(1)).replace(".", "\u066B")
        )
      ),
      el(
        "div",
        { className: "pv-checks" },
        check2("justify", t("preview.justify")),
        marginBoxes() ? check2("header", t("preview.header")) : null,
        marginBoxes() ? check2("numbers", t("preview.numbers")) : null
      )
    ), focused >= 0 && controls()[focused]?.focus({ preventScroll: !0 });
  }
  let fillers = /* @__PURE__ */ new Map(), seen = new IntersectionObserver(
    (entries) => {
      for (let entry of entries)
        entry.isIntersecting && (fillers.get(entry.target)?.(), fillers.delete(entry.target), seen.unobserve(entry.target));
    },
    { root: desk, rootMargin: "1200px 0px" }
  ), timer;
  function scheduleRender(ms = 280) {
    element.hidden || (clearTimeout(timer), timer = setTimeout(render4, ms));
  }
  function render4() {
    clearTimeout(timer);
    let source = host.source();
    if (element.hidden || !source) return;
    let s = host.settings(), g = pageGeometry(s), gap = 2 * g.margin, vars = printVars(s, host.writeFont()), flow = () => {
      let node = el("div", { className: "pv-flow", dir: "rtl" });
      node.style.width = `${g.textWidth}px`, node.style.height = `${g.textHeight}px`, node.style.columnWidth = `${g.textWidth}px`, node.style.columnGap = `${gap}px`;
      for (let [name, value] of Object.entries(vars))
        node.style.setProperty(name, value);
      return node.append(paperCopy(source)), node;
    }, measure = flow();
    measure.classList.add("pv-measure"), document.body.append(measure);
    let pages = pageCount(measure.scrollWidth, g.textWidth, gap);
    measure.remove();
    let room = Math.max(160, desk.clientWidth - 48), scale = Math.min(1, room / g.width), title = host.title(), boxes = marginBoxes(), scroll = desk.scrollTop;
    seen.disconnect();
    let fill = /* @__PURE__ */ new Map();
    fillers = fill, desk.replaceChildren(
      ...Array.from({ length: pages }, (_, index) => {
        let text2 = el("div", { className: "pv-text" });
        fill.set(text2, () => {
          let page = flow();
          page.style.transform = `translateX(${index * (g.textWidth + gap)}px)`, text2.append(page);
        }), seen.observe(text2);
        let sheet2 = el(
          "div",
          { className: "pv-sheet" },
          text2,
          boxes && s.header && title && index ? el("div", { className: "pv-running" }, title) : null,
          boxes && s.numbers ? el("div", { className: "pv-number" }, persianDigits2(index + 1)) : null
        );
        sheet2.style.width = `${g.width}px`, sheet2.style.height = `${g.height}px`, sheet2.style.setProperty("--pv-margin", `${g.margin}px`);
        for (let [name, value] of Object.entries(vars))
          sheet2.style.setProperty(name, value);
        return sheet2.style.transform = `scale(${scale})`, el(
          "div",
          {
            className: "pv-slot",
            "aria-label": t("preview.pageOf", {
              n: persianDigits2(index + 1),
              total: persianDigits2(pages)
            }),
            role: "img"
          },
          sheet2
        );
      })
    ), desk.style.setProperty("--pv-w", `${g.width * scale}px`), desk.style.setProperty("--pv-h", `${g.height * scale}px`), desk.scrollTop = scroll, count.textContent = t("preview.pages", { n: persianDigits2(pages) });
  }
  function printNow() {
    preparePrint(), setTimeout(() => print(), 30);
  }
  function preparePrint() {
    let source = host.source();
    if (!source) return;
    let s = host.settings(), vars = printVars(s, host.writeFont()), root2 = document.getElementById("print-root");
    root2 || (root2 = el("div", { id: "print-root", dir: "rtl" }), document.body.append(root2));
    for (let [name, value] of Object.entries(vars))
      root2.style.setProperty(name, value);
    root2.replaceChildren(paperCopy(source));
    let rules = document.getElementById("print-page");
    rules || (rules = el("style", { id: "print-page" }), document.head.append(rules)), rules.textContent = `@media print{${pageRules(
      s,
      host.title(),
      vars["--pv-font"],
      marginBoxes()
    )}}`;
  }
  return addEventListener("beforeprint", preparePrint), new ResizeObserver(() => scheduleRender(120)).observe(desk), {
    element,
    get open() {
      return !element.hidden;
    },
    show() {
      element.hidden = !1, render4(), printButton.focus({ preventScroll: !0 });
    },
    hide() {
      element.hidden = !0, seen.disconnect(), fillers.clear(), desk.replaceChildren();
    },
    /** After the text changes. */
    changed: () => scheduleRender(),
    render: render4,
    print: printNow
  };
}

// app/src/word-diff.ts
function tokens(text2) {
  return text2.match(/\s*\S+\s*|\s+/gu) ?? [];
}
var bare = (token) => token.trim();
function wordDiff(before, after) {
  let a = tokens(before), b = tokens(after);
  if (a.length > 1500 || b.length > 1500 || !a.length)
    return after ? [{ kind: "added", text: after }] : [];
  let rows = a.length + 1, cols = b.length + 1, table = new Uint16Array(rows * cols);
  for (let i2 = a.length - 1; i2 >= 0; i2--)
    for (let j3 = b.length - 1; j3 >= 0; j3--)
      table[i2 * cols + j3] = bare(a[i2]) === bare(b[j3]) ? table[(i2 + 1) * cols + j3 + 1] + 1 : Math.max(table[(i2 + 1) * cols + j3], table[i2 * cols + j3 + 1]);
  let parts = [], push = (kind, text2) => {
    let last = parts[parts.length - 1];
    last?.kind === kind ? last.text += text2 : parts.push({ kind, text: text2 });
  }, i = 0, j2 = 0;
  for (; i < a.length && j2 < b.length; )
    bare(a[i]) === bare(b[j2]) ? (push("same", b[j2]), i++, j2++) : table[(i + 1) * cols + j2] >= table[i * cols + j2 + 1] ? push("removed", a[i++]) : push("added", b[j2++]);
  for (; i < a.length; ) push("removed", a[i++]);
  for (; j2 < b.length; ) push("added", b[j2++]);
  return parts;
}
function changedShare(parts) {
  let added = 0, all = 0;
  for (let part of parts) {
    if (part.kind === "removed") continue;
    let words = part.text.trim() ? part.text.trim().split(/\s+/u).length : 0;
    all += words, part.kind === "added" && (added += words);
  }
  return all ? added / all : 0;
}

// app/src/focus.ts
var NEXT = {
  off: "sentence",
  sentence: "paragraph",
  paragraph: "off"
}, STOP = /[.!?؟…۔]/, CLOSE = /[»"”’'›)\]}]/, SPACE3 = /[^\S\n]/;
function starts(text2) {
  let found2 = [0];
  for (let i = 0; i < text2.length; i++) {
    if (text2[i] === `
`) {
      found2.push(i + 1);
      continue;
    }
    if (!STOP.test(text2[i])) continue;
    let j2 = i;
    for (; j2 < text2.length && STOP.test(text2[j2]); ) j2++;
    for (; j2 < text2.length && CLOSE.test(text2[j2]); ) j2++;
    if (j2 === text2.length || !/\s/.test(text2[j2])) {
      i = j2 - 1;
      continue;
    }
    let k = j2;
    for (; k < text2.length && SPACE3.test(text2[k]); ) k++;
    k < text2.length && text2[k] !== `
` && found2.push(k), i = k - 1;
  }
  return found2;
}
function sentenceRange(text2, offset) {
  let at2 = Math.max(0, Math.min(offset, text2.length)), all = starts(text2), index = 0;
  for (; index + 1 < all.length && all[index + 1] <= at2; ) index++;
  let start2 = all[index], end = index + 1 < all.length ? all[index + 1] : text2.length;
  for (; end > start2 && /\s/.test(text2[end - 1]); ) end--;
  for (; start2 < end && /\s/.test(text2[start2]); ) start2++;
  return start2 < end ? [start2, end] : [at2, at2];
}
function currentBlock(state) {
  let { $head } = state.selection;
  if ($head.depth === 0) return null;
  let depth = $head.depth;
  for (let d = $head.depth; d > 0; d--)
    if ($head.node(d).isTextblock) {
      depth = d;
      break;
    }
  let parent = depth > 1 ? $head.node(depth - 1) : null;
  parent && /item/i.test(parent.type.name) && depth--;
  let from2 = $head.before(depth);
  return { from: from2, to: from2 + $head.node(depth).nodeSize };
}
function currentSentence(state) {
  let { $head } = state.selection, block = $head.parent;
  if (!block.isTextblock) return null;
  let text2 = block.textBetween(0, block.content.size, void 0, `
`), [start2, end] = sentenceRange(text2, $head.parentOffset);
  if (start2 === end) return null;
  let base2 = $head.start();
  return { from: base2 + start2, to: base2 + end };
}
function focusDecorations(state, mode) {
  if (mode === "off") return DecorationSet.empty;
  let attrs = { class: "is-current" };
  if (mode === "paragraph") {
    let block = currentBlock(state);
    return block ? DecorationSet.create(state.doc, [
      Decoration.node(block.from, block.to, attrs)
    ]) : DecorationSet.empty;
  }
  let sentence = currentSentence(state);
  return sentence ? DecorationSet.create(state.doc, [
    Decoration.inline(sentence.from, sentence.to, attrs)
  ]) : DecorationSet.empty;
}
var focusKey = new PluginKey("sarvFocus");
function focusPlugin(initial = () => "off", changed = () => {
}) {
  return new Plugin({
    key: focusKey,
    state: {
      init: (_, state) => {
        let mode = initial();
        return { mode, decorations: focusDecorations(state, mode) };
      },
      apply(tr2, value, _old, state) {
        let mode = tr2.getMeta(focusKey) ?? value.mode;
        return mode === "off" ? value.mode === "off" ? value : { mode, decorations: DecorationSet.empty } : mode === value.mode && !tr2.docChanged && !tr2.selectionSet ? value : { mode, decorations: focusDecorations(state, mode) };
      }
    },
    view: () => ({
      update(view, previous) {
        let mode = focusModeOf(view.state), before = focusModeOf(previous);
        mode !== before && queueMicrotask(() => changed(mode, before));
      }
    }),
    props: {
      decorations: (state) => focusKey.getState(state)?.decorations,
      attributes: (state) => {
        let mode = focusKey.getState(state)?.mode ?? "off";
        return mode === "off" ? {} : { class: `focus-${mode}` };
      }
    }
  });
}
function focusModeOf(state) {
  return focusKey.getState(state)?.mode ?? "off";
}
var Focus2 = Extension.create({
  name: "focusMode",
  addOptions() {
    return { mode: "off", onChange: () => {
    }, canLeave: () => !0 };
  },
  addStorage() {
    return { mode: this.options.mode };
  },
  addCommands() {
    return {
      setFocusMode: (mode) => ({ tr: tr2, dispatch }) => (dispatch && (tr2.setMeta(focusKey, mode).setMeta("addToHistory", !1), this.storage.mode = mode), !0),
      cycleFocusMode: () => ({ commands, state }) => commands.setFocusMode(NEXT[focusModeOf(state)])
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-f": () => this.editor.commands.cycleFocusMode(),
      Escape: () => focusModeOf(this.editor.state) !== "off" && this.options.canLeave() ? this.editor.commands.setFocusMode("off") : !1
    };
  },
  addProseMirrorPlugins() {
    return [
      focusPlugin(
        () => this.storage.mode,
        (mode, previous) => this.options.onChange(mode, previous)
      )
    ];
  }
});

// app/src/typewriter.ts
var TYPEWRITER_LINE = 0.45, TYPING_WINDOW = 400, key3 = new PluginKey("sarvTypewriter");
function scroller(dom) {
  for (let node = dom.parentElement; node; node = node.parentElement) {
    let { overflowY } = getComputedStyle(node);
    if (/(auto|scroll)/.test(overflowY)) return node;
  }
  return document.scrollingElement ?? document.body;
}
function reducedMotion2() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function typewriterDelta(caretTop, caretBottom, boxTop, boxHeight) {
  return (caretTop + caretBottom) / 2 - (boxTop + boxHeight * TYPEWRITER_LINE);
}
var Scroller = class {
  view = null;
  enabled;
  typedAt = -1 / 0;
  pointer = !1;
  /** The state just scrolled for, so ProseMirror's own scroll to the
   * caret is skipped for it. */
  scrolledFor = null;
  found = null;
  padding = "";
  padded = !1;
  resize = null;
  listening = !1;
  constructor(enabled) {
    this.enabled = enabled;
  }
  release = () => {
    this.pointer = !1;
  };
  /** Found once the editor is on the page; until then nothing scrolls. */
  get box() {
    let dom = this.view?.dom;
    return !this.found && dom?.isConnected && (this.found = scroller(dom), this.padding = this.found.style.paddingBottom), this.found;
  }
  attach(view) {
    this.view = view, this.listening || (this.listening = !0, addEventListener("pointerup", this.release), addEventListener("pointercancel", this.release));
  }
  /** Room under the text, so the last line can reach the caret line.
   * True when it was just turned on. */
  pad(on2 = this.enabled) {
    let box = this.box;
    if (on2 === this.padded || !box) return !1;
    if (this.padded = on2, on2) {
      let fit = () => {
        box.style.paddingBottom = `${Math.round(box.clientHeight * (1 - TYPEWRITER_LINE))}px`;
      };
      fit(), typeof ResizeObserver < "u" && (this.resize = new ResizeObserver(fit), this.resize.observe(box));
    } else
      this.resize?.disconnect(), this.resize = null, box.style.paddingBottom = this.padding;
    return on2;
  }
  /** Moves the page so the caret line sits at TYPEWRITER_LINE. */
  center() {
    let { view, box } = this;
    if (!view || !box) return;
    let caret;
    try {
      caret = view.coordsAtPos(view.state.selection.head);
    } catch {
      return;
    }
    let page = box === document.scrollingElement, top = page ? 0 : box.getBoundingClientRect().top, height = page ? innerHeight : box.clientHeight, delta = typewriterDelta(caret.top, caret.bottom, top, height);
    Math.abs(delta) < 2 || (box.scrollBy({ top: delta, behavior: reducedMotion2() ? "auto" : "smooth" }), this.scrolledFor = view.state);
  }
  update(view, previous) {
    this.view = view;
    let { state } = view;
    if (this.pad()) return this.center();
    !this.enabled || this.pointer || key3.getState(state) === key3.getState(previous) && (performance.now() - this.typedAt > TYPING_WINDOW || state.doc === previous.doc && state.selection.eq(previous.selection) || this.center());
  }
  destroy() {
    removeEventListener("pointerup", this.release), removeEventListener("pointercancel", this.release), this.listening = !1, this.pad(!1);
  }
}, Typewriter = Extension.create({
  name: "typewriter",
  addOptions() {
    return { enabled: !1, onChange: () => {
    } };
  },
  addStorage() {
    return { scroller: new Scroller(this.options.enabled) };
  },
  addCommands() {
    return {
      setTypewriter: (on2, quiet = !1) => ({ tr: tr2, dispatch }) => {
        let { scroller: scroller2 } = this.storage;
        return dispatch && on2 !== scroller2.enabled && (scroller2.enabled = on2, tr2.setMeta("addToHistory", !1), quiet || queueMicrotask(() => this.options.onChange(on2))), !0;
      },
      toggleTypewriter: () => ({ commands }) => commands.setTypewriter(!this.storage.scroller.enabled)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-t": () => this.editor.commands.toggleTypewriter()
    };
  },
  onDestroy() {
    this.storage.scroller.destroy();
  },
  addProseMirrorPlugins() {
    let { scroller: scroller2 } = this.storage, typed = () => (scroller2.typedAt = performance.now(), !1);
    return [
      new Plugin({
        key: key3,
        state: {
          init: () => ({}),
          apply: (_tr, token) => token
        },
        view(view) {
          return scroller2.attach(view), {
            update: (view2, previous) => scroller2.update(view2, previous)
          };
        },
        props: {
          // These run before ProseMirror handles the key, so Enter and
          // Backspace count as typing by the time the view updates.
          handleDOMEvents: {
            keydown: typed,
            beforeinput: typed,
            compositionend: typed,
            pointerdown: () => (scroller2.pointer = !0, scroller2.typedAt = -1 / 0, !1)
          },
          // Skip ProseMirror's jump to the caret when the page was just
          // moved for it; any other scroll to the caret still happens.
          handleScrollToSelection: (view) => scroller2.scrolledFor === view.state
        }
      })
    ];
  }
});

// app/src/reading-stats.ts
var WORD2 = new RegExp("[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}\\u200c\\u200d_'\u2019-]|[.,\u066B\u066C/:](?=\\p{N}))*", "gu");
function wordCount(text2) {
  return text2.match(WORD2)?.length ?? 0;
}
function readingMinutes(words, wpm = 200) {
  return words > 0 ? Math.ceil(words / wpm) : 0;
}

// app/src/main.ts
setUiLanguage("fa");
document.documentElement.lang = "fa";
document.documentElement.dir = "rtl";
var themeStyle = el("style", {}, themeStyles);
document.head.append(themeStyle);
var settings, user = null, editor = null, currentId = "", loadedId = "", ignored = /* @__PURE__ */ new Set(), root = el("div", { id: "app" });
document.body.append(root);
function applyLook() {
  document.documentElement.dataset.theme = resolvedTheme(settings.theme), document.documentElement.style.setProperty(
    "--font",
    fontStack(settings.font)
  ), document.documentElement.style.setProperty(
    "--write-font",
    fontStack(settings.font === DEFAULT_FONT ? "vazirmatn" : settings.font)
  ), root.classList.toggle("show-ai", settings.showAi), root.classList.toggle("ai-spectrum", settings.aiInk === "spectrum");
}
async function start() {
  settings = await getSettings(), applyLook(), matchMedia("(prefers-color-scheme: dark)").addEventListener(
    "change",
    applyLook
  ), keepStorage(), showEditor();
}
var status = el("span", { className: "status", "aria-live": "polite" }), docTitle = el("span", { className: "doc-title" }), docList = el("nav", { className: "doc-list", "aria-label": "\u0646\u0648\u0634\u062A\u0647\u200C\u0647\u0627" }), panel = el("aside", { className: "panel", "aria-label": "\u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u0647\u0627" }), sheet = el("div", { className: "sheet-layer", hidden: !0 }), writeFooter = el("div", {
  className: "write-footer",
  "aria-live": "off"
}), viewMenu = el("div", {
  className: "view-menu",
  role: "dialog",
  "aria-label": t("view.menu"),
  hidden: !0
}), viewButton = iconButton("view", t("view.menu"), () => toggleViewMenu());
viewButton.setAttribute("aria-expanded", "false");
var openFile = el("input", {
  type: "file",
  accept: ".md,.markdown,.txt,text/markdown,text/plain",
  hidden: !0
});
openFile.onchange = async () => {
  let file = openFile.files?.[0];
  openFile.value = "", file && await openTextFile(file);
};
var preview = createPreview({
  source: () => editor?.view.dom ?? null,
  title: () => editor ? titleOf(editor.getText({ blockSeparator: `
` })) : "",
  settings: () => settings.print,
  save: (patch) => {
    settings = { ...settings, print: { ...settings.print, ...patch } }, saveSetting({ print: settings.print });
  },
  writeFont: () => fontStack(settings.font === DEFAULT_FONT ? "vazirmatn" : settings.font),
  onClose: () => togglePreview(!1)
});
isNative && preview.element.querySelector(".pv-print")?.remove();
var previewButton = iconButton(
  "page",
  t("preview.open"),
  () => togglePreview()
);
previewButton.setAttribute("aria-pressed", "false");
function togglePreview(open = !preview.open) {
  if (open && editor && focusModeOf(editor.state) !== "off" && editor.commands.setFocusMode("off"), root.classList.toggle("previewing", open), root.classList.remove("show-panel"), previewButton.setAttribute("aria-pressed", String(open)), open) preview.show();
  else {
    let inside = preview.element.contains(document.activeElement);
    preview.hide(), inside && previewButton.focus({ preventScroll: !0 });
  }
}
function showEditor() {
  let sidebar = el(
    "div",
    { className: "sidebar" },
    el(
      "div",
      { className: "sidebar-head" },
      el("img", { src: "brand/logo.svg", alt: "", className: "brand" }),
      el("strong", {}, "\u0633\u0631\u0648"),
      iconButton("open", t("file.openMarkdown"), () => openFile.click()),
      iconButton("plus", "\u0646\u0648\u0634\u062A\u0647\u0654 \u062A\u0627\u0632\u0647", () => openDoc(createDoc()), "icon"),
      openFile
    ),
    docList
  ), menu = iconButton(
    "menu",
    "\u0646\u0648\u0634\u062A\u0647\u200C\u0647\u0627",
    () => root.classList.toggle("show-docs")
  );
  menu.classList.add("only-narrow");
  let mic = iconButton(
    "mic",
    "\u0646\u0648\u0634\u062A\u0646 \u0628\u0627 \u0635\u062F\u0627",
    () => void dictate(),
    "icon mic"
  ), header = el(
    "header",
    { className: "topbar" },
    menu,
    el("div", { className: "title-group" }, docTitle, status),
    el(
      "div",
      { className: "actions" },
      mic,
      viewButton,
      previewButton,
      iconButton("sparkle", "\u0628\u0627\u0632\u0646\u0648\u06CC\u0633\u06CC \u0648 \u062A\u0631\u062C\u0645\u0647", () => openRewrite()),
      iconButton("download", "\u062E\u0631\u0648\u062C\u06CC", () => openExport()),
      iconButton("gear", "\u062A\u0646\u0638\u06CC\u0645\u0627\u062A", () => openSettings())
    )
  ), toolbar = formatBar(), surface = el("div", { className: "surface" }), suggestionsToggle = el(
    "button",
    { type: "button", className: "suggestions-toggle only-narrow" },
    "\u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u0647\u0627"
  );
  suggestionsToggle.onclick = () => root.classList.toggle("show-panel"), root.replaceChildren(
    sidebar,
    el(
      "main",
      { className: "workspace" },
      header,
      toolbar,
      el("div", { className: "page" }, surface),
      // Before the toggle: the footer's background would cover it.
      writeFooter,
      suggestionsToggle,
      // Outside the top bar, which focus mode dims.
      viewMenu
    ),
    panel,
    preview.element,
    sheet
  ), root.onclick = (event) => {
    event.target.closest(".sidebar a") && root.classList.remove("show-docs");
  }, root.onmousemove = () => {
    root.classList.contains("typing") && (root.classList.remove("typing"), renderStats());
  }, currentId = listDocs()[0]?.id ?? createDoc(), mountEditor(surface), settings.focusMode !== "off" && onFocusChange(settings.focusMode, "off"), openDoc(currentId);
}
function toggleViewMenu(open = viewMenu.hidden) {
  viewMenu.hidden = !open, viewButton.setAttribute("aria-expanded", String(open)), open && (renderViewMenu(), viewMenu.querySelector("button, input")?.focus());
}
var outsideViewMenu = (target) => !viewMenu.contains(target) && !viewButton.contains(target);
addEventListener("pointerdown", (event) => {
  !viewMenu.hidden && outsideViewMenu(event.target) && toggleViewMenu(!1);
});
viewMenu.addEventListener("focusout", (event) => {
  let next = event.relatedTarget;
  next && outsideViewMenu(next) && toggleViewMenu(!1);
});
function renderViewMenu() {
  if (!editor) return;
  let mode = focusModeOf(editor.state), modes = el(
    "div",
    { className: "segmented", role: "group", "aria-label": t("view.focus") },
    ...["off", "sentence", "paragraph"].map((each) => {
      let button = el(
        "button",
        { type: "button", "aria-pressed": String(each === mode) },
        t(`view.focus.${each}`)
      );
      return button.onclick = () => {
        toggleViewMenu(!1), editor?.chain().focus().setFocusMode(each).run();
      }, button;
    })
  ), toggle = (label, hint, checked, change) => {
    let box = el("input", { type: "checkbox", checked });
    return box.onchange = () => change(box.checked), el(
      "label",
      { className: "view-toggle" },
      box,
      el("span", {}, el("span", {}, label), el("small", {}, hint))
    );
  }, mod = /Mac|iP(hone|ad|od)/.test(navigator.platform) ? "\u2318" : "Ctrl", key4 = (letter) => el("kbd", { dir: "ltr" }, `${mod}+Shift+${letter}`);
  viewMenu.replaceChildren(
    el("h3", {}, t("view.focus")),
    modes,
    el("p", { className: "muted small" }, t("view.focus.hint")),
    toggle(
      t("view.typewriter"),
      t("view.typewriter.hint"),
      editor.storage.typewriter.scroller.enabled,
      (on2) => editor?.commands.setTypewriter(on2)
    ),
    toggle(
      t("view.showMarkdown"),
      t("view.showMarkdown.hint"),
      settings.showMarkdown,
      (on2) => {
        editor && setShowMarkdown(editor.view, on2), saveSetting({ showMarkdown: on2 });
      }
    ),
    toggle(t("view.showAi"), t("view.showAi.hint"), settings.showAi, (on2) => {
      root.classList.toggle("show-ai", on2), saveSetting({ showAi: on2 });
    }),
    inkChoice(),
    ...isNative ? [] : [
      el(
        "p",
        { className: "muted small shortcuts" },
        `${t("view.focus")} `,
        key4("F"),
        `${t("stats.separator")}${t("view.typewriter")} `,
        key4("T")
      )
    ]
  );
}
function inkChoice() {
  return el(
    "div",
    { className: "view-ink" },
    el("span", {}, t("view.aiInk")),
    el(
      "div",
      { className: "segmented", role: "group", "aria-label": t("view.aiInk") },
      ...["spectrum", "soft"].map((ink) => {
        let button = el(
          "button",
          { type: "button", "aria-pressed": String(settings.aiInk === ink) },
          el("i", { className: `swatch swatch-${ink}`, "aria-hidden": "true" }),
          t(`view.aiInk.${ink}`)
        );
        return button.onclick = () => {
          root.classList.toggle("ai-spectrum", ink === "spectrum"), saveSetting({ aiInk: ink }), settings = { ...settings, aiInk: ink }, renderViewMenu(), viewMenu.querySelector('.view-ink [aria-pressed="true"]')?.focus();
        }, button;
      })
    )
  );
}
var saving = Promise.resolve();
function saveSetting(patch) {
  return saving = saving.then(async () => {
    settings = await updateSettings(patch);
  }), saving;
}
var typewriterByFocus = !1;
function onFocusChange(mode, previous) {
  root.classList.toggle("focusing", mode !== "off"), mode !== "off" && preview.open && togglePreview(!1), root.classList.remove("show-docs", "show-panel"), settings.focusMode !== mode && saveSetting({ focusMode: mode }), viewMenu.hidden || renderViewMenu(), editor && (previous === "off" && settings.typewriterInFocus && !editor.storage.typewriter.scroller.enabled ? (typewriterByFocus = !0, editor.commands.setTypewriter(!0, !0)) : mode === "off" && typewriterByFocus && (typewriterByFocus = !1, editor.commands.setTypewriter(!1, !0)));
}
function renderStats() {
  if (!editor) return;
  let { doc: doc3 } = editor.state, words = wordCount(doc3.textBetween(0, doc3.content.size, `
`, `
`));
  if (!words) {
    writeFooter.textContent = "";
    return;
  }
  let share = authorshipShare(doc3), parts = [
    ["", t(words === 1 ? "stats.word" : "stats.words", { n: words })],
    [
      // Phones drop it to keep the footer on one line.
      "stat-time",
      // 200 words a minute, as reading-stats.ts counts.
      words < 200 ? t("stats.underMinute") : t("stats.minutes", { n: readingMinutes(words) })
    ]
  ];
  share.ai && parts.push(["", t("stats.own", { n: share.own })]), writeFooter.replaceChildren(
    ...parts.map(
      ([className, text2], index) => el("span", { className }, index ? t("stats.separator") + text2 : text2)
    )
  );
}
function renderDocList() {
  let docs = listDocs();
  docList.replaceChildren(
    ...docs.map((doc3) => {
      let link = el(
        "a",
        {
          href: "#",
          className: doc3.id === currentId ? "current" : "",
          "aria-current": doc3.id === currentId ? "page" : void 0
        },
        el("span", {}, doc3.title || "\u0628\u06CC\u200C\u0639\u0646\u0648\u0627\u0646"),
        el("small", {}, new Date(doc3.updated).toLocaleDateString("fa-IR"))
      );
      link.onclick = (event) => {
        event.preventDefault(), openDoc(doc3.id);
      };
      let remove = iconButton("trash", "\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646", () => {
        confirm(`\xAB${doc3.title || "\u0628\u06CC\u200C\u0639\u0646\u0648\u0627\u0646"}\xBB \u067E\u0627\u06A9 \u0634\u0648\u062F\u061F \u0628\u0631\u06AF\u0631\u062F\u0627\u0646\u062F\u0646\u06CC \u0646\u06CC\u0633\u062A.`) && (doc3.id === loadedId && (loadedId = ""), deleteDoc(doc3.id), doc3.id === currentId ? openDoc(listDocs()[0]?.id ?? createDoc()) : renderDocList());
      });
      return el("div", { className: "doc-item" }, link, remove);
    })
  );
}
var formatButtons = [];
function formatBar() {
  let button = (content, title, run3, active, className = "") => {
    let node = el(
      "button",
      {
        type: "button",
        title,
        "aria-label": title,
        "aria-pressed": "false",
        className
      },
      content
    );
    return node.onmousedown = (event) => event.preventDefault(), node.onclick = run3, formatButtons.push({ node, active }), node;
  }, drawn = (icon) => {
    let span = el("span", { className: "drawn" });
    return span.innerHTML = ICONS[icon], span;
  }, chain = () => editor.chain().focus(), is = (name, attrs) => () => editor?.isActive(name, attrs) ?? !1, gap = () => el("span", { className: "gap", "aria-hidden": "true" });
  return el(
    "div",
    { className: "format-bar", role: "toolbar", "aria-label": "\u0642\u0627\u0644\u0628\u200C\u0628\u0646\u062F\u06CC" },
    el(
      "div",
      { className: "format-row" },
      button(
        "\u0628",
        "\u067E\u0631\u0631\u0646\u06AF",
        () => chain().toggleBold().run(),
        is("bold"),
        "glyph bold"
      ),
      button(
        "\u062E",
        "\u06A9\u062C",
        () => chain().toggleItalic().run(),
        is("italic"),
        "glyph italic"
      ),
      gap(),
      button(
        "\u0639\u0646\u0648\u0627\u0646",
        "\u0639\u0646\u0648\u0627\u0646",
        () => chain().toggleHeading({ level: 2 }).run(),
        is("heading", { level: 2 }),
        "word"
      ),
      gap(),
      button(
        drawn("list"),
        "\u0641\u0647\u0631\u0633\u062A",
        () => chain().toggleBulletList().run(),
        is("bulletList"),
        "flip"
      ),
      button(
        drawn("numbered"),
        "\u0641\u0647\u0631\u0633\u062A \u0634\u0645\u0627\u0631\u0647\u200C\u062F\u0627\u0631",
        () => chain().toggleOrderedList().run(),
        is("orderedList"),
        "flip"
      ),
      button(
        drawn("quote"),
        "\u0646\u0642\u0644\u200C\u0642\u0648\u0644",
        () => chain().toggleBlockquote().run(),
        is("blockquote"),
        "flip"
      )
    )
  );
}
function updateFormatButtons() {
  for (let { node, active } of formatButtons)
    node.setAttribute("aria-pressed", String(active()));
}
var checkTimer, saveTimer, pendingMapping = null, checkRun = 0, typingTimer;
function mountEditor(surface) {
  editor = new Editor({
    element: surface,
    textDirection: "auto",
    extensions: [
      src_default.configure({ link: { openOnClick: !1 } }),
      Placeholder.configure({ placeholder: "\u0628\u0646\u0648\u06CC\u0633\u06CC\u062F \u06CC\u0627 \u0628\u0686\u0633\u0628\u0627\u0646\u06CC\u062F\u2026" }),
      CharacterCount,
      BlockDirection,
      MarkdownMarks.configure({ show: settings.showMarkdown }),
      AiText,
      AiInk,
      Issues,
      FixAsTyped,
      Focus2.configure({
        mode: settings.focusMode,
        // Escape closes an open sheet or the view menu first.
        canLeave: () => sheet.hidden && viewMenu.hidden,
        onChange: (mode, previous) => onFocusChange(mode, previous)
      }),
      Typewriter.configure({
        enabled: settings.typewriter,
        // Only the writer's own changes; focus mode's are quiet.
        onChange: (on2) => {
          typewriterByFocus = !1, viewMenu.hidden || renderViewMenu(), saveSetting({ typewriter: on2 });
        }
      })
    ],
    editorProps: {
      attributes: {
        class: "editor",
        spellcheck: "false",
        autocorrect: "off",
        autocapitalize: "off",
        "aria-label": "\u0645\u062A\u0646"
      },
      handleClick(view, pos, event) {
        let target = event.target.closest(
          "[data-issue]"
        );
        return setActive(target?.dataset.issue ?? null, !!target), !1;
      },
      // Plain text that reads as Markdown comes in formatted; rich paste
      // and other text paste as before.
      handlePaste: (view, event) => pasteMarkdown(view, event)
    },
    onUpdate: () => {
      scheduleCheck(), scheduleSave(), preview.changed(), root.classList.add("typing"), clearTimeout(typingTimer), typingTimer = setTimeout(() => {
        root.classList.remove("typing"), renderStats();
      }, 1200);
    },
    onTransaction: ({ transaction }) => {
      pendingMapping && transaction.docChanged && pendingMapping.appendMapping(transaction.mapping);
      let { issues, active } = issueState(editor.state);
      issues !== shownIssues ? renderPanel() : active !== shownActive && markActive(active), updateFormatButtons();
    }
  });
}
function openDoc(id) {
  if (!editor) return;
  flushSave(), loadedId = "", currentId = id;
  let content = loadDoc(id) ?? {
    type: "doc",
    content: [{ type: "paragraph" }]
  };
  editor.view.updateState(
    EditorState.create({
      doc: createDocument(content, editor.schema),
      plugins: editor.state.plugins
    })
  ), loadedId = id, dirty = !1, ignored.clear(), renderDocList(), docTitle.textContent = listDocs().find((doc3) => doc3.id === id)?.title || "\u0628\u06CC\u200C\u0639\u0646\u0648\u0627\u0646", root.classList.remove("show-docs"), renderStats(), preview.changed(), runCheck();
}
var dirty = !1;
function scheduleSave() {
  dirty = !0, clearTimeout(saveTimer), saveTimer = setTimeout(flushSave, 500);
}
function flushSave() {
  if (clearTimeout(saveTimer), !editor || !loadedId || !dirty) return;
  dirty = !1;
  let title = titleOf(editor.getText({ blockSeparator: `
` }));
  try {
    saveDoc(loadedId, editor.getJSON(), title);
  } catch {
    toast(
      "\u062C\u0627\u06CC \u0630\u062E\u06CC\u0631\u0647 \u067E\u0631 \u0627\u0633\u062A. \u0627\u0632 \u0646\u0648\u0634\u062A\u0647\u200C\u0647\u0627 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646 \u0628\u06AF\u06CC\u0631\u06CC\u062F \u0648 \u0686\u0646\u062F \u0646\u0648\u0634\u062A\u0647 \u0631\u0627 \u067E\u0627\u06A9 \u06A9\u0646\u06CC\u062F."
    );
  }
  docTitle.textContent = title || "\u0628\u06CC\u200C\u0639\u0646\u0648\u0627\u0646", renderDocList();
}
addEventListener("pagehide", flushSave);
document.addEventListener("visibilitychange", () => {
  document.visibilityState === "hidden" && flushSave();
});
addEventListener("storage", (event) => {
  editor && (event.key === "sarv.docs" && renderDocList(), !(!loadedId || event.key !== `sarv.doc.${loadedId}`) && (event.newValue === null ? (loadedId = "", clearTimeout(saveTimer), toast("\u0627\u06CC\u0646 \u0646\u0648\u0634\u062A\u0647 \u062F\u0631 \u067E\u0646\u062C\u0631\u0647\u0654 \u062F\u06CC\u06AF\u0631\u06CC \u067E\u0627\u06A9 \u0634\u062F."), openDoc(listDocs()[0]?.id ?? createDoc())) : dirty ? toast(
    "\u0627\u06CC\u0646 \u0646\u0648\u0634\u062A\u0647 \u062F\u0631 \u067E\u0646\u062C\u0631\u0647\u0654 \u062F\u06CC\u06AF\u0631\u06CC \u0647\u0645 \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F\u061B \u0646\u0633\u062E\u0647\u0654 \u0627\u06CC\u0646 \u067E\u0646\u062C\u0631\u0647 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."
  ) : openDoc(loadedId)));
});
var pendingTries = 10;
function scheduleCheck() {
  clearTimeout(checkTimer), pendingTries = 10, checkTimer = setTimeout(() => void runCheck(), 700);
}
async function runCheck() {
  if (!editor) return;
  let run3 = ++checkRun, doc3 = editor.state.doc, map2 = textMap(doc3);
  pendingMapping = new Mapping();
  let mapping = pendingMapping;
  if (!map2.text.trim()) {
    editor.view.dispatch(editor.state.tr.setMeta(issuesKey, { issues: [] })), status.textContent = "";
    return;
  }
  status.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC\u2026";
  try {
    let { issues: found2, pending: pending3 } = await check(
      map2.text,
      {
        dictionary: settings.dictionary,
        categories: settings.categories,
        persianRegister: settings.persianRegister,
        englishInLatin: settings.englishInLatin
      },
      () => run3 === checkRun
    );
    if (run3 !== checkRun || !editor) return;
    let located = locate(doc3, found2, mapping, editor.state.doc).filter(
      (issue) => !ignored.has(ignoreKey(issue))
    ), fixed = settings.fixAsYouType && editor.isFocused && !editor.view.composing ? fixTransaction(editor.state, located) : null;
    if (fixed) {
      editor.view.dispatch(fixed), editor.view.dispatch(closeHistory(editor.state.tr));
      return;
    }
    editor.view.dispatch(
      editor.state.tr.setMeta(issuesKey, {
        issues: [
          ...located,
          ...fixCards(editor.state, located).filter(
            (card) => !ignored.has(ignoreKey(card))
          )
        ].sort((a, b) => a.from - b.from)
      })
    ), pending3 && pendingTries-- > 0 && (clearTimeout(checkTimer), checkTimer = setTimeout(() => void runCheck(), 1e3));
  } catch {
    run3 === checkRun && (status.textContent = "\u0628\u0631\u0631\u0633\u06CC \u0645\u062A\u0646 \u0634\u0631\u0648\u0639 \u0646\u0634\u062F.");
  } finally {
    pendingMapping === mapping && (pendingMapping = null);
  }
}
var ignoreKey = (issue) => `${issue.ruleId}|${issue.original}`, filter = "all";
function setActive(key4, reveal = !1) {
  editor && (editor.view.dispatch(editor.state.tr.setMeta(issuesKey, { active: key4 })), key4 && reveal && (root.classList.add("show-panel"), panel.querySelector(`[data-key="${CSS.escape(key4)}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" })));
}
function apply2(issue, replacement) {
  if (!editor) return;
  let { state } = editor;
  if (state.doc.textBetween(issue.from, issue.to) !== issue.original) return;
  let tr2 = state.tr.insertText(replacement, issue.from, issue.to);
  editor.view.dispatch(
    issue.ruleId === "fa-fixed" ? refuse(tr2, replacement) : tr2
  ), editor.commands.focus();
}
var shownIssues = null, shownActive = null;
function markActive(active) {
  shownActive = active;
  for (let card of panel.querySelectorAll(".card"))
    card.classList.toggle("active", card.dataset.key === active);
}
function renderPanel() {
  if (!editor) return;
  let { issues, active } = issueState(editor.state);
  shownIssues = issues, shownActive = active;
  let counts = { all: issues.length };
  for (let issue of issues)
    counts[issue.category] = (counts[issue.category] ?? 0) + 1;
  let words = editor.storage.characterCount?.words?.() ?? 0;
  status.textContent = issues.length ? `${issues.length.toLocaleString("fa-IR")} \u067E\u06CC\u0634\u0646\u0647\u0627\u062F` : words ? "\u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC \u0646\u06CC\u0633\u062A" : "";
  let tabs = el(
    "div",
    { className: "tabs", role: "tablist" },
    ...["all", "correctness", "clarity", "engagement", "delivery"].map(
      (category) => {
        let tab = el(
          "button",
          {
            type: "button",
            role: "tab",
            className: category === filter ? "on" : "",
            "aria-selected": String(category === filter)
          },
          t(`category.${category}`),
          counts[category] ? el("b", {}, counts[category].toLocaleString("fa-IR")) : ""
        );
        return tab.onclick = () => {
          filter = category, renderPanel();
        }, tab;
      }
    )
  ), cards = issues.filter(
    (issue) => filter === "all" || issue.category === filter
  ).map((issue) => {
    let replacements = issue.replacements.slice(0, 4).map((replacement) => {
      let button = el(
        "button",
        { type: "button", className: "replacement" },
        replacement || "(\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646)"
      );
      return button.onclick = (event) => {
        event.stopPropagation(), apply2(issue, replacement);
      }, button;
    }), ignore = el(
      "button",
      { type: "button", className: "link" },
      "\u0646\u0627\u062F\u06CC\u062F\u0647 \u0628\u06AF\u06CC\u0631"
    );
    ignore.onclick = (event) => {
      event.stopPropagation(), ignored.add(ignoreKey(issue)), editor.view.dispatch(
        editor.state.tr.setMeta(issuesKey, {
          issues: issueState(editor.state).issues.filter(
            (item) => ignoreKey(item) !== ignoreKey(issue)
          )
        })
      );
    };
    let learn = issue.kind === "spelling" && issue.ruleId !== "fa-fixed" ? el(
      "button",
      { type: "button", className: "link" },
      "\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0648\u0627\u0698\u0647\u200C\u0646\u0627\u0645\u0647"
    ) : null;
    learn && (learn.onclick = async (event) => {
      event.stopPropagation(), settings = await updateSettings({
        dictionary: [.../* @__PURE__ */ new Set([...settings.dictionary, issue.original])]
      }), runCheck();
    });
    let card = el(
      "article",
      {
        className: `card sarv-${issue.category}${issue.key === active ? " active" : ""}`,
        tabIndex: 0,
        "data-key": issue.key
      },
      el("p", { className: "card-title" }, issue.shortMessage || issue.message),
      issue.shortMessage && issue.message !== issue.shortMessage ? el("p", { className: "card-detail" }, issue.message) : null,
      el(
        "div",
        { className: "card-row" },
        el("span", { className: "original" }, issue.original),
        replacements.length ? el("span", { className: "arrow" }, "\u2190") : null,
        ...replacements
      ),
      el("div", { className: "card-actions" }, ignore, learn)
    );
    return card.onmouseenter = () => {
      issueState(editor.state).active !== issue.key && setActive(issue.key);
    }, card.onclick = () => {
      editor.commands.setTextSelection({ from: issue.from, to: issue.to }), editor.commands.scrollIntoView();
    }, card;
  }), close2 = iconButton(
    "close",
    "\u0628\u0633\u062A\u0646",
    () => root.classList.remove("show-panel")
  );
  close2.classList.add("only-narrow"), panel.replaceChildren(
    el("div", { className: "panel-head" }, el("h2", {}, "\u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u0647\u0627"), close2),
    tabs,
    cards.length ? el("div", { className: "cards" }, ...cards) : el(
      "div",
      { className: "empty" },
      el("img", {
        src: "brand/logo.svg",
        alt: "",
        className: "empty-mark"
      }),
      el(
        "p",
        {},
        issues.length ? "\u062F\u0631 \u0627\u06CC\u0646 \u062F\u0633\u062A\u0647 \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC \u0646\u06CC\u0633\u062A." : "\u0645\u062A\u0646 \u0634\u0645\u0627 \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC \u0646\u062F\u0627\u0631\u062F."
      )
    )
  );
}
function openSheet(title, ...content) {
  let close2 = iconButton("close", "\u0628\u0633\u062A\u0646", closeSheet), box = el(
    "section",
    {
      className: "sheet",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title
    },
    el("div", { className: "sheet-head" }, el("h2", {}, title), close2),
    ...content
  );
  sheet.replaceChildren(box), sheet.hidden = !1, sheet.onclick = (event) => {
    event.target === sheet && closeSheet();
  }, box.querySelector("button, select, input")?.focus();
}
function closeSheet() {
  sheet.hidden = !0, sheet.replaceChildren(), sheetClosed?.(), sheetClosed = void 0;
}
var sheetClosed;
addEventListener("keydown", (event) => {
  event.key !== "Escape" || !event.isTrusted || (sheet.hidden ? viewMenu.hidden ? preview.open && !event.defaultPrevented && preview.element.contains(document.activeElement) ? togglePreview(!1) : !event.defaultPrevented && editor && focusModeOf(editor.state) !== "off" && editor.commands.setFocusMode("off") : (toggleViewMenu(!1), viewButton.focus()) : closeSheet());
});
var TONES = [
  "improve",
  "fix",
  "formal",
  "colloquial",
  "polite",
  "official",
  "friendly",
  "concise",
  "simple",
  "rephrase",
  "poetic"
];
function selectedRange() {
  let { state } = editor, { from: from2, to } = state.selection;
  if (from2 === to) {
    let $from = state.selection.$from;
    from2 = $from.start(), to = $from.end();
  }
  return { from: from2, to, text: textOf(state.doc, from2, to) };
}
function textOf(doc3, from2, to) {
  return doc3.textBetween(
    from2,
    to,
    `
`,
    (node) => node.type.name === "hardBreak" ? `
` : ""
  );
}
function openRewrite() {
  editor && import("./chunks/byok-2ORWPLPI.js").then(openRewriteWithKey, () => toast(STALE));
}
var STALE = "\u0627\u06CC\u0646 \u0628\u062E\u0634 \u0628\u0627\u0632 \u0646\u0634\u062F\u061B \u0634\u0627\u06CC\u062F \xAB\u0633\u0631\u0648\xBB \u0628\u0647\u200C\u0631\u0648\u0632 \u0634\u062F\u0647 \u06CC\u0627 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u0642\u0637\u0639 \u0627\u0633\u062A. \u0635\u0641\u062D\u0647 \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F.";
function openRewriteWithKey(byok) {
  if (!byok.ready(settings)) {
    let open = el(
      "button",
      { type: "button", className: "primary" },
      "\u062A\u0646\u0638\u06CC\u0645 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC"
    );
    open.onclick = () => void openSettings("ai-settings"), openSheet(
      "\u0628\u0627\u0632\u0646\u0648\u06CC\u0633\u06CC \u0648 \u062A\u0631\u062C\u0645\u0647",
      el(
        "p",
        { className: "note" },
        byok.hasKey(settings) ? `\u0628\u0631\u0627\u06CC ${byok.providerLabel(settings)} \u06CC\u06A9 \u0645\u062F\u0644 \u0647\u0645 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A: \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \xAB\u0641\u0647\u0631\u0633\u062A \u0645\u062F\u0644\u200C\u0647\u0627\xBB \u0631\u0627 \u0628\u0632\u0646\u06CC\u062F \u0648 \u06CC\u06A9\u06CC \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.` : "\u0628\u0627\u0632\u0646\u0648\u06CC\u0633\u06CC \u0648 \u062A\u0631\u062C\u0645\u0647 \u0628\u0627 \u06A9\u0644\u06CC\u062F API \u062E\u0648\u062F\u062A\u0627\u0646 \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u062F: \u0645\u062A\u0646 \u0627\u0632 \u0645\u0631\u0648\u0631\u06AF\u0631 \u0634\u0645\u0627 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0628\u0647 \u0633\u0631\u0648\u06CC\u0633 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC\u200C\u0627\u06CC \u0645\u06CC\u200C\u0631\u0648\u062F \u06A9\u0647 \u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F \u0648 \xAB\u0633\u0631\u0648\xBB \u0622\u0646 \u0631\u0627 \u0646\u0645\u06CC\u200C\u0628\u06CC\u0646\u062F. \u06CC\u06A9 \u0633\u0631\u0648\u06CC\u0633 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F \u0648 \u06A9\u0644\u06CC\u062F\u0634 \u0631\u0627 \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F." + (byok.SHARED_URL ? ` ${t("sharedAi.orTurnOn")}` : "")
      ),
      el("div", { className: "row" }, open)
    );
    return;
  }
  if (byok.usesShared(settings)) {
    openRewriteShared(byok);
    return;
  }
  let label = byok.providerLabel(settings);
  rewriteSheet(async (request, signal) => {
    let text2 = await byok.run(
      settings,
      request,
      signal
    );
    return text2 === null ? null : { text: text2, note: `\u0628\u0627 ${label}\u060C \u0628\u0627 \u06A9\u0644\u06CC\u062F \u062E\u0648\u062F\u062A\u0627\u0646` };
  }, label);
}
function openRewriteShared(byok) {
  let ownKey = el("button", { type: "button" }, t("sharedAi.useOwnKey"));
  if (ownKey.onclick = () => void openSettings("ai-settings"), !byok.sharedIntroSeen()) {
    let go = el(
      "button",
      { type: "button", className: "primary" },
      t("sharedAi.continue")
    );
    go.onclick = () => {
      byok.markSharedIntroSeen(), closeSheet(), openRewriteShared(byok);
    }, openSheet(
      t("sharedAi.introTitle"),
      el("p", { className: "note" }, t("sharedAi.optionHelp")),
      el("div", { className: "row" }, go, ownKey)
    );
    return;
  }
  let usedUp = byok.sharedUsedUp();
  if (usedUp) {
    openSheet(
      "\u0628\u0627\u0632\u0646\u0648\u06CC\u0633\u06CC \u0648 \u062A\u0631\u062C\u0645\u0647",
      el("p", { className: "note" }, usedUp),
      el("div", { className: "row" }, ownKey)
    );
    return;
  }
  rewriteSheet(
    (request, signal) => byok.runShared(
      settings,
      request,
      signal
    ),
    "Claude (Sarv shared)"
  );
}
function rewriteSheet(send, by) {
  let range = selectedRange();
  if (!range.text.trim()) {
    toast("\u0645\u062A\u0646\u06CC \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F \u06CC\u0627 \u0645\u06A9\u0627\u0646\u200C\u0646\u0645\u0627 \u0631\u0627 \u062F\u0631 \u06CC\u06A9 \u0628\u0646\u062F \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F.");
    return;
  }
  let controller, lastRequest, reply = "", showChanges = !0, result = el("div", { className: "result", dir: "auto" }), changes = el("input", { type: "checkbox", checked: showChanges }), changed = el("span", { className: "muted small" }), changesRow = el(
    "div",
    { className: "result-tools", hidden: !0 },
    el("label", { className: "pv-check" }, changes, t("rewrite.showChanges")),
    changed
  );
  changes.onchange = () => {
    showChanges = changes.checked, showReply(!1);
  };
  let showReply = (arrive) => {
    let diff = lastRequest?.operation !== "translate", parts = diff ? wordDiff(range.text, reply) : [{ kind: "added", text: reply }];
    changed.textContent = diff ? t("rewrite.changed", {
      n: Math.round(changedShare(parts) * 100).toLocaleString("fa-IR")
    }) : "";
    let index = 0, spans = [], wordsOf2 = (text2, added) => (text2.match(/\s+|\S+/gu) ?? []).map((word) => {
      if (!word.trim()) return word;
      let span = el("span", {}, word);
      return added && (span.className = "ai-word", span.style.setProperty("--h", String(hueOf(index++)))), spans.push(span), span;
    }), nodes = [];
    for (let part of parts)
      if (part.kind === "removed") {
        if (!(diff && showChanges)) continue;
        let gone = el("del", { className: "diff-removed" }, part.text);
        spans.push(gone), nodes.push(gone);
      } else part.kind === "added" && diff ? nodes.push(
        el("ins", { className: "diff-added" }, ...wordsOf2(part.text, !0))
      ) : nodes.push(...wordsOf2(part.text, part.kind === "added"));
    if (arrive && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let step = stepFor(spans.length);
      spans.forEach((span, order) => {
        span.classList.add("ai-arrive"), span.style.setProperty("--delay", `${Math.round(order * step)}ms`);
      });
    }
    result.classList.toggle("with-changes", diff && showChanges), result.replaceChildren(...nodes), changesRow.hidden = !diff;
  }, actions = el("div", { className: "result-actions", hidden: !0 }), left = el("p", { className: "muted small" }), run3 = async (request) => {
    controller?.abort();
    let current = controller = new AbortController();
    lastRequest = request, actions.hidden = !0, changesRow.hidden = !0, result.className = "result busy", result.textContent = request.operation === "translate" ? t("rewrite.translating") : t("rewrite.rewriting");
    try {
      let answer = await send(request, current.signal);
      if (!answer || current !== controller) return;
      result.className = "result", reply = answer.text, showChanges = request.operation !== "translate" && changedShare(wordDiff(range.text, reply)) <= 0.6, changes.checked = showChanges, showReply(!0), actions.hidden = !1, left.textContent = answer.note;
    } catch (error) {
      if (current !== controller) return;
      result.className = "result error", result.textContent = error.message, changesRow.hidden = !0, left.textContent = "";
    }
  }, choose = (chip) => {
    for (let other of chip.closest(".sheet").querySelectorAll(".chips .chip"))
      other.setAttribute("aria-pressed", String(other === chip));
    return !0;
  }, tones = el(
    "div",
    { className: "chips" },
    ...TONES.map((style2) => {
      let chip = el(
        "button",
        { type: "button", className: "chip" },
        t(`rewrite.${style2}`)
      );
      return chip.onclick = () => choose(chip) && run3({
        operation: "rewrite",
        text: range.text,
        style: style2,
        register: settings.persianRegister,
        ...settings.englishInLatin ? { englishInLatin: !0 } : {}
      }), chip;
    })
  ), translate = el(
    "div",
    { className: "chips" },
    ...["en", "fa"].map((target) => {
      let chip = el(
        "button",
        { type: "button", className: "chip" },
        target === "en" ? "\u062A\u0631\u062C\u0645\u0647 \u0628\u0647 \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC" : "\u062A\u0631\u062C\u0645\u0647 \u0628\u0647 \u0641\u0627\u0631\u0633\u06CC"
      );
      return chip.onclick = () => choose(chip) && run3({
        operation: "translate",
        text: range.text,
        targetLanguage: target
      }), chip;
    })
  ), use = el(
    "button",
    { type: "button", className: "primary" },
    "\u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u06A9\u0646"
  );
  use.onclick = () => {
    let { state } = editor;
    if (textOf(state.doc, range.from, range.to) !== range.text) {
      toast("\u0645\u062A\u0646 \u062F\u0631 \u0627\u06CC\u0646 \u0645\u06CC\u0627\u0646 \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.");
      return;
    }
    let lines = reply.split(`
`), words = (line) => line ? [{ type: "text", text: line }] : [], $from = state.doc.resolve(range.from), oneBlock = $from.parent.isTextblock && $from.sameParent(state.doc.resolve(range.to));
    insertAi(
      editor,
      { from: range.from, to: range.to },
      oneBlock ? lines.flatMap(
        (line, index) => index ? [{ type: "hardBreak" }, ...words(line)] : words(line)
      ) : lines.map((line) => ({ type: "paragraph", content: words(line) })),
      by
    ), closeSheet();
  };
  let again = el("button", { type: "button" }, t("rewrite.anotherVersion"));
  again.onclick = () => lastRequest && run3(lastRequest);
  let copy2 = el("button", { type: "button" }, "\u0631\u0648\u0646\u0648\u0634\u062A");
  copy2.onclick = () => void navigator.clipboard?.writeText(reply), actions.append(use, again, copy2), sheetClosed = () => controller?.abort(), openSheet(
    "\u0628\u0627\u0632\u0646\u0648\u06CC\u0633\u06CC \u0648 \u062A\u0631\u062C\u0645\u0647",
    el("blockquote", { className: "source", dir: "auto" }, range.text),
    el("h3", {}, "\u0644\u062D\u0646"),
    tones,
    el("h3", {}, "\u062A\u0631\u062C\u0645\u0647"),
    translate,
    result,
    changesRow,
    actions,
    left
  );
}
var recording = null, starting = !1;
async function dictate() {
  if (editor) {
    if (recording) return stopDictation();
    if (!starting) {
      starting = !0;
      try {
        await startDictation(editor);
      } finally {
        starting = !1;
      }
    }
  }
}
async function startDictation(target) {
  let state;
  try {
    state = await speech.status();
  } catch {
    toast("\u0646\u0648\u0634\u062A\u0646 \u0628\u0627 \u0635\u062F\u0627 \u062F\u0631 \u0627\u06CC\u0646 \u0645\u0631\u0648\u0631\u06AF\u0631 \u06A9\u0627\u0631 \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F.");
    return;
  }
  if (!state.ready) return offerModel();
  let docId = loadedId, { from: from2, to } = target.state.selection, follow = ({ transaction }) => {
    from2 = transaction.mapping.map(from2, -1), to = transaction.mapping.map(to, 1);
  }, meter = el(
    "span",
    { className: "meter" },
    ...Array.from({ length: 5 }, () => el("i"))
  ), clock = el("span", { className: "clock" }, "\u06F0:\u06F0\u06F0"), stop = iconButton(
    "stop",
    "\u067E\u0627\u06CC\u0627\u0646 \u0648 \u0646\u0648\u0634\u062A\u0646",
    () => void stopDictation(),
    "icon stop"
  ), cancel = el("button", { type: "button", className: "link" }, "\u0644\u063A\u0648"), pill = el(
    "div",
    { className: "dictation", role: "status" },
    el("span", { className: "dot" }),
    meter,
    clock,
    stop,
    cancel
  ), tick, showDraft, live = await speech.live(
    settings.englishInLatin,
    ({ stable, text: text2 }) => showDraft?.(stable, text2)
  ).catch(() => {
  }), active;
  try {
    active = await record(
      (level) => {
        meter.querySelectorAll("i").forEach((bar, index) => {
          bar.style.transform = `scaleY(${Math.max(0.15, Math.min(1, level * (1.4 - Math.abs(index - 2) * 0.25)))})`;
        });
      },
      () => {
        toast("\u062F\u0648 \u062F\u0642\u06CC\u0642\u0647 \u0634\u062F\u061B \u0636\u0628\u0637 \u062A\u0645\u0627\u0645 \u0634\u062F."), stopDictation();
      },
      (piece) => live?.push(piece)
    );
  } catch {
    live?.cancel(), toast(
      "\xAB\u0633\u0631\u0648\xBB \u0628\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0641\u0648\u0646 \u062F\u0633\u062A\u0631\u0633\u06CC \u0646\u062F\u0627\u0631\u062F. \u062F\u0633\u062A\u0631\u0633\u06CC \u0631\u0627 \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u062F\u0633\u062A\u06AF\u0627\u0647 \u06CC\u0627 \u0645\u0631\u0648\u0631\u06AF\u0631 \u0628\u062F\u0647\u06CC\u062F."
    );
    return;
  }
  recording = active, target.on("transaction", follow);
  let draft = dictationDraft(target, from2);
  showDraft = draft.update;
  let finish = () => {
    clearInterval(tick), target.off("transaction", follow), showDraft = void 0, live?.cancel(), draft.remove(), pill.remove(), recording === active && (recording = null), document.querySelector(".mic")?.classList.remove("on"), stopDictation = async () => {
    }, cancelDictation = () => {
    };
  };
  cancelDictation = () => {
    active.cancel(), finish();
  }, cancel.onclick = () => cancelDictation();
  let started = Date.now();
  tick = setInterval(() => {
    let seconds = Math.floor((Date.now() - started) / 1e3);
    clock.textContent = `${Math.floor(seconds / 60).toLocaleString("fa-IR")}:${String(
      seconds % 60
    ).padStart(2, "0").replace(/\d/g, (d) => "\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9"[+d])}`;
  }, 250), document.querySelector(".mic")?.classList.add("on"), document.body.append(pill), stopDictation = async () => {
    stopDictation = async () => {
    }, pill.classList.add("busy"), clock.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u0646\u0648\u0634\u062A\u0646\u2026", stop.disabled = !0;
    let audio = await active.stop();
    try {
      if (audio.length < 16e3 / 2) throw new Error("short");
      let text2;
      try {
        if (!live) throw new Error("not live");
        text2 = await live.stop();
      } catch {
        ({ text: text2 } = await speech.transcribe(audio, settings.englishInLatin));
      }
      if (!text2) toast("\u0686\u06CC\u0632\u06CC \u0634\u0646\u06CC\u062F\u0647 \u0646\u0634\u062F.");
      else if (editor !== target || loadedId !== docId)
        await navigator.clipboard?.writeText(text2).catch(() => {
        }), toast(`\u0646\u0648\u0634\u062A\u0647 \u0639\u0648\u0636 \u0634\u062F\u061B \u0645\u062A\u0646 \u062F\u0631 \u062D\u0627\u0641\u0638\u0647\u0654 \u0645\u0648\u0642\u062A \u0627\u0633\u062A: ${text2}`, 9e3);
      else {
        let size = target.state.doc.content.size, at2 = { from: Math.min(from2, size), to: Math.min(to, size) }, before = target.state.doc.textBetween(
          Math.max(0, at2.from - 1),
          at2.from
        ), spaced = before && !/\s/.test(before) ? ` ${text2}` : text2;
        target.chain().focus().insertContentAt(at2, spaced).run();
      }
    } catch (error) {
      toast(
        error.message === "short" ? "\u0636\u0628\u0637 \u062E\u06CC\u0644\u06CC \u06A9\u0648\u062A\u0627\u0647 \u0628\u0648\u062F." : "\u062A\u0628\u062F\u06CC\u0644 \u0635\u062F\u0627 \u0628\u0647 \u0645\u062A\u0646 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F."
      );
    } finally {
      finish();
    }
  };
}
var stopDictation = async () => {
}, cancelDictation = () => {
};
addEventListener("pagehide", () => cancelDictation());
document.addEventListener("visibilitychange", () => {
  document.visibilityState === "hidden" && recording && stopDictation();
});
function offerModel() {
  let progress = el("progress", { max: 1, value: 0, hidden: !0 }), start2 = el(
    "button",
    { type: "button", className: "primary" },
    "\u062F\u0627\u0646\u0644\u0648\u062F \u0645\u062F\u0644 (\u06F2\u06F3\u06F0 \u0645\u06AF\u0627\u0628\u0627\u06CC\u062A)"
  ), note = el("p", { className: "muted small" });
  start2.onclick = async () => {
    start2.disabled = !0, progress.hidden = !1;
    try {
      await speech.download((loaded, total) => {
        progress.value = loaded / total, note.textContent = `${Math.round(100 * loaded / total).toLocaleString("fa-IR")}\u066A`;
      }), closeSheet(), toast("\u0645\u062F\u0644 \u0622\u0645\u0627\u062F\u0647 \u0627\u0633\u062A. \u062F\u0648\u0628\u0627\u0631\u0647 \u0631\u0648\u06CC \u0645\u06CC\u06A9\u0631\u0648\u0641\u0648\u0646 \u0628\u0632\u0646\u06CC\u062F.");
    } catch {
      note.textContent = "\u062F\u0627\u0646\u0644\u0648\u062F \u06A9\u0627\u0645\u0644 \u0646\u0634\u062F. \u0627\u062A\u0635\u0627\u0644 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F \u0648 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646\u06CC\u062F.", start2.disabled = !1;
    }
  }, openSheet(
    "\u0646\u0648\u0634\u062A\u0646 \u0628\u0627 \u0635\u062F\u0627",
    el(
      "p",
      {},
      "\xAB\u0633\u0631\u0648\xBB \u06AF\u0641\u062A\u0627\u0631 \u0641\u0627\u0631\u0633\u06CC \u0631\u0627 \u0631\u0648\u06CC \u0647\u0645\u06CC\u0646 \u062F\u0633\u062A\u06AF\u0627\u0647 \u0628\u0647 \u0645\u062A\u0646 \u062A\u0628\u062F\u06CC\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F \u0648 \u0635\u062F\u0627 \u0647\u0631\u06AF\u0632 \u0627\u0632 \u062F\u0633\u062A\u06AF\u0627\u0647 \u0628\u06CC\u0631\u0648\u0646 \u0646\u0645\u06CC\u200C\u0631\u0648\u062F. \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u06A9\u0627\u0631 \u06CC\u06A9 \u0628\u0627\u0631 \u0645\u062F\u0644 \u06AF\u0641\u062A\u0627\u0631 (\u0634\u0646\u0648\u0627 \u06A9\u0648\u0686\u06CC\u06A9\u060C \u062D\u062F\u0648\u062F \u06F2\u06F3\u06F0 \u0645\u06AF\u0627\u0628\u0627\u06CC\u062A) \u0627\u0632 Hugging Face \u062F\u0627\u0646\u0644\u0648\u062F \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0627\u0632 \u0622\u0646 \u067E\u0633 \u0631\u0648\u06CC \u0647\u0645\u06CC\u0646 \u062F\u0633\u062A\u06AF\u0627\u0647 \u0645\u06CC\u200C\u0645\u0627\u0646\u062F."
    ),
    start2,
    progress,
    note
  );
}
function openExport() {
  if (!editor) return;
  let json = stripAi(editor.getJSON()), title = titleOf(editor.getText({ blockSeparator: `
` })), option = (label, hint, run3) => {
    let button = el(
      "button",
      { type: "button", className: "option" },
      el("strong", {}, label),
      el("small", {}, hint)
    );
    return button.onclick = async () => {
      try {
        await run3(), closeSheet();
      } catch {
        toast("\u062E\u0631\u0648\u062C\u06CC \u0633\u0627\u062E\u062A\u0647 \u0646\u0634\u062F.");
      }
    }, button;
  };
  openSheet(
    "\u062E\u0631\u0648\u062C\u06CC",
    el(
      "div",
      { className: "options" },
      option(
        "Word (.docx)",
        "\u0628\u0631\u0627\u06CC Word \u0648 Google Docs",
        async () => saveFile(await toDocx(json), fileName(title, "docx"))
      ),
      // The app views have no print dialog: PDF is made on the website.
      isNative ? null : option("PDF", "\u0628\u0627 \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0635\u0641\u062D\u0647\u200C\u0647\u0627\u060C \u0642\u0644\u0645 \u0648 \u062D\u0627\u0634\u06CC\u0647", () => {
        closeSheet(), togglePreview(!0);
      }),
      option(
        "Markdown (.md)",
        "\u0646\u06CC\u0645\u200C\u0641\u0627\u0635\u0644\u0647\u200C\u0647\u0627 \u062D\u0641\u0638 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F",
        () => saveFile(
          new Blob([toMarkdown(json)], { type: "text/markdown" }),
          fileName(title, "md")
        )
      ),
      option(
        "\u0645\u062A\u0646 \u0633\u0627\u062F\u0647 (.txt)",
        "",
        () => saveFile(
          new Blob([toText(json)], { type: "text/plain" }),
          fileName(title, "txt")
        )
      ),
      option("\u0631\u0648\u0646\u0648\u0634\u062A", "\u06A9\u0644 \u0645\u062A\u0646 \u062F\u0631 \u062D\u0627\u0641\u0638\u0647\u0654 \u0645\u0648\u0642\u062A", async () => {
        await navigator.clipboard.writeText(toText(json)), toast("\u0631\u0648\u0646\u0648\u0634\u062A \u0634\u062F.");
      })
    )
  );
}
function select(label, value, options, change) {
  let node = el(
    "select",
    {},
    ...options.map(
      ([key4, text2]) => el("option", { value: key4, selected: key4 === value }, text2)
    )
  );
  return node.onchange = () => change(node.value), el("label", { className: "field" }, el("span", {}, label), node);
}
async function openSettings(section) {
  let save = async (patch) => {
    settings = await updateSettings(patch), applyLook(), runCheck();
  }, categories = el(
    "div",
    { className: "checks" },
    ...["correctness", "clarity", "engagement", "delivery"].map(
      (category) => {
        let box = el("input", {
          type: "checkbox",
          checked: settings.categories[category]
        });
        return box.onchange = () => save({
          categories: { ...settings.categories, [category]: box.checked }
        }), el("label", {}, box, t(`category.${category}`));
      }
    )
  ), dictionary = el(
    "div",
    { className: "words" },
    ...settings.dictionary.length ? settings.dictionary.map((word) => {
      let remove = iconButton("close", `\u0628\u0631\u062F\u0627\u0634\u062A\u0646 ${word}`, async () => {
        await save({
          dictionary: settings.dictionary.filter((item) => item !== word)
        }), openSettings();
      });
      return el("span", { className: "word" }, word, remove);
    }) : [el("p", { className: "muted small" }, "\u0647\u0646\u0648\u0632 \u0648\u0627\u0698\u0647\u200C\u0627\u06CC \u0646\u06CC\u0641\u0632\u0648\u062F\u0647\u200C\u0627\u06CC\u062F.")]
  ), speechState = el("p", { className: "muted small" }, "\u2026"), speechButton = el("button", { type: "button" });
  speech.status().then((state) => {
    speechState.textContent = state.ready ? "\u0645\u062F\u0644 \u06AF\u0641\u062A\u0627\u0631 \u0631\u0648\u06CC \u0627\u06CC\u0646 \u062F\u0633\u062A\u06AF\u0627\u0647 \u0627\u0633\u062A." : "\u0645\u062F\u0644 \u06AF\u0641\u062A\u0627\u0631 \u062F\u0627\u0646\u0644\u0648\u062F \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.", speechButton.textContent = state.ready ? "\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646 \u0645\u062F\u0644 (\u06F2\u06F3\u06F0 \u0645\u06AF\u0627\u0628\u0627\u06CC\u062A)" : "\u062F\u0627\u0646\u0644\u0648\u062F \u0645\u062F\u0644", speechButton.onclick = async () => {
      state.ready ? (await speech.remove(), openSettings()) : offerModel();
    };
  }).catch(() => {
    speechState.textContent = "\u0646\u0648\u0634\u062A\u0646 \u0628\u0627 \u0635\u062F\u0627 \u062F\u0631 \u0627\u06CC\u0646 \u0645\u0631\u0648\u0631\u06AF\u0631 \u06A9\u0627\u0631 \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F.", speechButton.hidden = !0;
  });
  let backup = el("button", { type: "button" }, "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646 \u0627\u0632 \u0647\u0645\u0647\u0654 \u0646\u0648\u0634\u062A\u0647\u200C\u0647\u0627");
  backup.onclick = () => saveFile(
    new Blob([JSON.stringify(exportAll())], { type: "application/json" }),
    `sarv-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`
  );
  let restore = el("input", {
    type: "file",
    accept: ".json,.md,.txt",
    hidden: !0
  }), restoreButton = el("button", { type: "button" }, "\u0622\u0648\u0631\u062F\u0646 \u0641\u0627\u06CC\u0644");
  restoreButton.onclick = () => restore.click(), restore.onchange = async () => {
    let file = restore.files?.[0];
    if (file)
      try {
        let text2 = await file.text();
        file.name.endsWith(".json") ? toast(
          `${importAll(JSON.parse(text2)).toLocaleString("fa-IR")} \u0646\u0648\u0634\u062A\u0647 \u0622\u0645\u062F.`
        ) : (closeSheet(), await openTextFile(file)), renderDocList();
      } catch {
        toast("\u0627\u06CC\u0646 \u0641\u0627\u06CC\u0644 \u062E\u0648\u0627\u0646\u062F\u0647 \u0646\u0634\u062F.");
      }
  };
  let account;
  {
    let byok;
    try {
      byok = await import("./chunks/byok-2ORWPLPI.js");
    } catch {
      toast(STALE);
      return;
    }
    account = byok.aiSettings(
      settings,
      async (patch) => {
        settings = await updateSettings(patch);
      },
      () => void openSettings("ai-settings")
    );
  }
  openSheet(
    "\u062A\u0646\u0638\u06CC\u0645\u0627\u062A",
    el("h3", {}, "\u0646\u0645\u0627\u06CC\u0634"),
    select(
      "\u0642\u0644\u0645",
      settings.font,
      FONTS.map(
        (font) => [
          font.id,
          `${t(`font.${font.id}`)} \xB7 ${t(`font.${font.id}Note`)}`
        ]
      ),
      (font) => save({ font })
    ),
    select(
      "\u067E\u0648\u0633\u062A\u0647",
      settings.theme,
      [
        ["system", "\u0645\u0627\u0646\u0646\u062F \u062F\u0633\u062A\u06AF\u0627\u0647"],
        ["light", "\u0631\u0648\u0634\u0646"],
        ["dark", "\u062A\u06CC\u0631\u0647"]
      ],
      (theme) => save({ theme })
    ),
    (() => {
      let box = el("input", {
        type: "checkbox",
        checked: settings.typewriterInFocus
      });
      return box.onchange = () => save({ typewriterInFocus: box.checked }), el(
        "label",
        { className: "checks" },
        box,
        t("settings.typewriterInFocus")
      );
    })(),
    el("h3", {}, "\u0628\u0631\u0631\u0633\u06CC \u0645\u062A\u0646"),
    select(
      "\u0633\u0628\u06A9 \u0646\u0648\u0634\u062A\u0646",
      settings.persianRegister,
      [
        ["auto", "\u062E\u0648\u062F\u06A9\u0627\u0631\u060C \u0627\u0632 \u0631\u0648\u06CC \u0645\u062A\u0646"],
        ["formal", "\u0631\u0633\u0645\u06CC (\u06A9\u062A\u0627\u0628\u06CC)"],
        ["casual", "\u0645\u062D\u0627\u0648\u0631\u0647 (\u0634\u06A9\u0633\u062A\u0647)"]
      ],
      (persianRegister) => save({ persianRegister })
    ),
    (() => {
      let box = el("input", {
        type: "checkbox",
        checked: settings.fixAsYouType
      });
      return box.onchange = () => save({ fixAsYouType: box.checked }), el(
        "label",
        { className: "checks" },
        box,
        "\u062F\u0631\u0633\u062A \u06A9\u0631\u062F\u0646 \u063A\u0644\u0637\u200C\u0647\u0627\u06CC \u062A\u0627\u06CC\u067E\u06CC \u0647\u0646\u06AF\u0627\u0645 \u0646\u0648\u0634\u062A\u0646 (\u0647\u0631 \u0627\u0635\u0644\u0627\u062D \u0631\u0627 \u0645\u06CC\u200C\u0634\u0648\u062F \u0628\u0631\u06AF\u0631\u062F\u0627\u0646\u062F)"
      );
    })(),
    (() => {
      let box = el("input", {
        type: "checkbox",
        checked: settings.englishInLatin
      });
      return box.onchange = () => save({ englishInLatin: box.checked }), el(
        "label",
        { className: "checks" },
        box,
        "\u0648\u0627\u0698\u0647\u200C\u0647\u0627\u06CC \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC\u0650 \u062C\u0627\u0646\u06CC\u0641\u062A\u0627\u062F\u0647 \u0628\u0627 \u062D\u0631\u0648\u0641 \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC (\u0631\u06CC\u06A9\u0627\u0645\u0646\u062F \u2190 recommend)"
      );
    })(),
    categories,
    el("h3", {}, "\u0648\u0627\u0698\u0647\u200C\u0646\u0627\u0645\u0647\u0654 \u0634\u0645\u0627"),
    dictionary,
    el("h3", {}, "\u0646\u0648\u0634\u062A\u0646 \u0628\u0627 \u0635\u062F\u0627"),
    speechState,
    speechButton,
    el("h3", {}, "\u0646\u0648\u0634\u062A\u0647\u200C\u0647\u0627"),
    el(
      "p",
      { className: "muted small" },
      "\u0646\u0648\u0634\u062A\u0647\u200C\u0647\u0627 \u0641\u0642\u0637 \u062F\u0631 \u0647\u0645\u06CC\u0646 \u0645\u0631\u0648\u0631\u06AF\u0631 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F \u0648 \u0628\u0647 \u0647\u06CC\u0686\u200C\u062C\u0627 \u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u0627\u06CC\u0646 \u0633\u0627\u06CC\u062A \u062F\u0631 \u0645\u0631\u0648\u0631\u06AF\u0631 \u0622\u0646\u200C\u0647\u0627 \u0631\u0627 \u0647\u0645 \u067E\u0627\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u062F\u061B \u06AF\u0627\u0647\u06CC \u067E\u0634\u062A\u06CC\u0628\u0627\u0646 \u0628\u06AF\u06CC\u0631\u06CC\u062F."
    ),
    el("div", { className: "row" }, backup, restoreButton, restore),
    ...account,
    el(
      "p",
      { className: "muted small about" },
      "\xAB\u0633\u0631\u0648\xBB \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631 \u0622\u0632\u0627\u062F \u0627\u0633\u062A (GPL-3.0). ",
      el("a", { href: "source.txt", target: "_blank" }, "\u06A9\u062F \u0645\u0646\u0628\u0639"),
      " \xB7 ",
      el(
        "a",
        { href: "licenses/sarv-grammar.txt", target: "_blank" },
        "\u0645\u062F\u0644\u200C\u0647\u0627 \u0648 \u062F\u0627\u062F\u0647\u200C\u0647\u0627"
      ),
      " \xB7 ",
      el(
        "a",
        { href: "licenses/app-libraries.txt", target: "_blank" },
        "\u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647\u200C\u0647\u0627"
      )
    )
  ), section && document.getElementById(section)?.scrollIntoView({ block: "start" });
}
async function openTextFile(file) {
  try {
    let text2 = await file.text(), content = /\.(md|markdown)$/i.test(file.name) || looksLikeMarkdown(text2) ? parseMarkdown(text2) : textToDoc(text2), doc3 = createDocument(content, editor.schema), plain = doc3.textBetween(0, doc3.content.size, `
`);
    openDoc(createDoc(content, titleOf(plain)));
  } catch {
    toast("\u0627\u06CC\u0646 \u0641\u0627\u06CC\u0644 \u062E\u0648\u0627\u0646\u062F\u0647 \u0646\u0634\u062F.");
  }
}
function textToDoc(text2) {
  return {
    type: "doc",
    content: text2.replace(/\r\n?/g, `
`).split(/\n{2,}/).map((block) => {
      let heading = /^(#{1,4})\s+(.*)$/.exec(block.trim());
      return heading ? {
        type: "heading",
        attrs: { level: Math.min(heading[1].length, 3) },
        content: [{ type: "text", text: heading[2] }]
      } : {
        type: "paragraph",
        content: block.split(`
`).flatMap(
          (line, index) => index ? [
            { type: "hardBreak" },
            ...line ? [{ type: "text", text: line }] : []
          ] : line ? [{ type: "text", text: line }] : []
        )
      };
    })
  };
}
start();
