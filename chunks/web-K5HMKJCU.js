import {
  Encoding
} from "./chunk-4CEVVQPZ.js";
import {
  WebPlugin,
  buildRequestInit
} from "./chunk-ZUPXVDVO.js";
import "./chunk-5J3HIRIZ.js";

// node_modules/@capacitor/filesystem/dist/esm/web.js
function resolve(path) {
  let posix = path.split("/").filter((item) => item !== "."), newPosix = [];
  return posix.forEach((item) => {
    item === ".." && newPosix.length > 0 && newPosix[newPosix.length - 1] !== ".." ? newPosix.pop() : newPosix.push(item);
  }), newPosix.join("/");
}
function isPathParent(parent, children) {
  parent = resolve(parent), children = resolve(children);
  let pathsA = parent.split("/"), pathsB = children.split("/");
  return parent !== children && pathsA.every((value, index) => value === pathsB[index]);
}
var FilesystemWeb = class _FilesystemWeb extends WebPlugin {
  constructor() {
    super(...arguments), this.DB_VERSION = 1, this.DB_NAME = "Disc", this._writeCmds = ["add", "put", "delete"], this.downloadFile = async (options) => {
      var _a, _b;
      let requestInit = buildRequestInit(options, options.webFetchExtra), response = await fetch(options.url, requestInit), blob;
      if (!options.progress)
        blob = await response.blob();
      else if (!response?.body)
        blob = new Blob();
      else {
        let reader = response.body.getReader(), bytes = 0, chunks = [], contentType = response.headers.get("content-type"), contentLength = parseInt(response.headers.get("content-length") || "0", 10);
        for (; ; ) {
          let { done, value } = await reader.read();
          if (done)
            break;
          chunks.push(value), bytes += value?.length || 0;
          let status = {
            url: options.url,
            bytes,
            contentLength
          };
          this.notifyListeners("progress", status);
        }
        let allChunks = new Uint8Array(bytes), position = 0;
        for (let chunk of chunks)
          typeof chunk > "u" || (allChunks.set(chunk, position), position += chunk.length);
        blob = new Blob([allChunks.buffer], { type: contentType || void 0 });
      }
      return { path: (await this.writeFile({
        path: options.path,
        directory: (_a = options.directory) !== null && _a !== void 0 ? _a : void 0,
        recursive: (_b = options.recursive) !== null && _b !== void 0 ? _b : !1,
        data: blob
      })).uri, blob };
    };
  }
  readFileInChunks(_options, _callback) {
    throw this.unavailable("Method not implemented.");
  }
  async initDb() {
    if (this._db !== void 0)
      return this._db;
    if (!("indexedDB" in window))
      throw this.unavailable("This browser doesn't support IndexedDB");
    return new Promise((resolve2, reject) => {
      let request = indexedDB.open(this.DB_NAME, this.DB_VERSION);
      request.onupgradeneeded = _FilesystemWeb.doUpgrade, request.onsuccess = () => {
        this._db = request.result, resolve2(request.result);
      }, request.onerror = () => reject(request.error), request.onblocked = () => {
        console.warn("db blocked");
      };
    });
  }
  static doUpgrade(event) {
    let db = event.target.result;
    switch (event.oldVersion) {
      case 0:
      case 1:
      default:
        db.objectStoreNames.contains("FileStorage") && db.deleteObjectStore("FileStorage"), db.createObjectStore("FileStorage", { keyPath: "path" }).createIndex("by_folder", "folder");
    }
  }
  async dbRequest(cmd, args) {
    let readFlag = this._writeCmds.indexOf(cmd) !== -1 ? "readwrite" : "readonly";
    return this.initDb().then((conn) => new Promise((resolve2, reject) => {
      let req = conn.transaction(["FileStorage"], readFlag).objectStore("FileStorage")[cmd](...args);
      req.onsuccess = () => resolve2(req.result), req.onerror = () => reject(req.error);
    }));
  }
  async dbIndexRequest(indexName, cmd, args) {
    let readFlag = this._writeCmds.indexOf(cmd) !== -1 ? "readwrite" : "readonly";
    return this.initDb().then((conn) => new Promise((resolve2, reject) => {
      let req = conn.transaction(["FileStorage"], readFlag).objectStore("FileStorage").index(indexName)[cmd](...args);
      req.onsuccess = () => resolve2(req.result), req.onerror = () => reject(req.error);
    }));
  }
  getPath(directory, uriPath) {
    let cleanedUriPath = uriPath !== void 0 ? uriPath.replace(/^[/]+|[/]+$/g, "") : "", fsPath = "";
    return directory !== void 0 && (fsPath += "/" + directory), uriPath !== "" && (fsPath += "/" + cleanedUriPath), fsPath;
  }
  async clear() {
    (await this.initDb()).transaction(["FileStorage"], "readwrite").objectStore("FileStorage").clear();
  }
  /**
   * Read a file from disk
   * @param options options for the file read
   * @return a promise that resolves with the read file data result
   */
  async readFile(options) {
    let path = this.getPath(options.directory, options.path), entry = await this.dbRequest("get", [path]);
    if (entry === void 0)
      throw Error("File does not exist.");
    return { data: entry.content ? entry.content : "" };
  }
  /**
   * Write a file to disk in the specified location on device
   * @param options options for the file write
   * @return a promise that resolves with the file write result
   */
  async writeFile(options) {
    let path = this.getPath(options.directory, options.path), data = options.data, encoding = options.encoding, doRecursive = options.recursive, occupiedEntry = await this.dbRequest("get", [path]);
    if (occupiedEntry && occupiedEntry.type === "directory")
      throw Error("The supplied path is a directory.");
    let parentPath = path.substr(0, path.lastIndexOf("/"));
    if (await this.dbRequest("get", [parentPath]) === void 0) {
      let subDirIndex = parentPath.indexOf("/", 1);
      if (subDirIndex !== -1) {
        let parentArgPath = parentPath.substr(subDirIndex);
        await this.mkdir({
          path: parentArgPath,
          directory: options.directory,
          recursive: doRecursive
        });
      }
    }
    if (!encoding && !(data instanceof Blob) && (data = data.indexOf(",") >= 0 ? data.split(",")[1] : data, !this.isBase64String(data)))
      throw Error("The supplied data is not valid base64 content.");
    let now = Date.now(), pathObj = {
      path,
      folder: parentPath,
      type: "file",
      size: data instanceof Blob ? data.size : data.length,
      ctime: now,
      mtime: now,
      content: data
    };
    return await this.dbRequest("put", [pathObj]), {
      uri: pathObj.path
    };
  }
  /**
   * Append to a file on disk in the specified location on device
   * @param options options for the file append
   * @return a promise that resolves with the file write result
   */
  async appendFile(options) {
    let path = this.getPath(options.directory, options.path), data = options.data, encoding = options.encoding, parentPath = path.substr(0, path.lastIndexOf("/")), now = Date.now(), ctime = now, occupiedEntry = await this.dbRequest("get", [path]);
    if (occupiedEntry && occupiedEntry.type === "directory")
      throw Error("The supplied path is a directory.");
    if (await this.dbRequest("get", [parentPath]) === void 0) {
      let subDirIndex = parentPath.indexOf("/", 1);
      if (subDirIndex !== -1) {
        let parentArgPath = parentPath.substr(subDirIndex);
        await this.mkdir({
          path: parentArgPath,
          directory: options.directory,
          recursive: !0
        });
      }
    }
    if (!encoding && !this.isBase64String(data))
      throw Error("The supplied data is not valid base64 content.");
    if (occupiedEntry !== void 0) {
      if (occupiedEntry.content instanceof Blob)
        throw Error("The occupied entry contains a Blob object which cannot be appended to.");
      occupiedEntry.content !== void 0 && !encoding ? data = btoa(atob(occupiedEntry.content) + atob(data)) : data = occupiedEntry.content + data, ctime = occupiedEntry.ctime;
    }
    let pathObj = {
      path,
      folder: parentPath,
      type: "file",
      size: data.length,
      ctime,
      mtime: now,
      content: data
    };
    await this.dbRequest("put", [pathObj]);
  }
  /**
   * Delete a file from disk
   * @param options options for the file delete
   * @return a promise that resolves with the deleted file data result
   */
  async deleteFile(options) {
    let path = this.getPath(options.directory, options.path);
    if (await this.dbRequest("get", [path]) === void 0)
      throw Error("File does not exist.");
    if ((await this.dbIndexRequest("by_folder", "getAllKeys", [IDBKeyRange.only(path)])).length !== 0)
      throw Error("Folder is not empty.");
    await this.dbRequest("delete", [path]);
  }
  /**
   * Create a directory.
   * @param options options for the mkdir
   * @return a promise that resolves with the mkdir result
   */
  async mkdir(options) {
    let path = this.getPath(options.directory, options.path), doRecursive = options.recursive, parentPath = path.substr(0, path.lastIndexOf("/")), depth = (path.match(/\//g) || []).length, parentEntry = await this.dbRequest("get", [parentPath]), occupiedEntry = await this.dbRequest("get", [path]);
    if (depth === 1)
      throw Error("Cannot create Root directory");
    if (occupiedEntry !== void 0)
      throw Error("Current directory does already exist.");
    if (!doRecursive && depth !== 2 && parentEntry === void 0)
      throw Error("Parent directory must exist");
    if (doRecursive && depth !== 2 && parentEntry === void 0) {
      let parentArgPath = parentPath.substr(parentPath.indexOf("/", 1));
      await this.mkdir({
        path: parentArgPath,
        directory: options.directory,
        recursive: doRecursive
      });
    }
    let now = Date.now(), pathObj = {
      path,
      folder: parentPath,
      type: "directory",
      size: 0,
      ctime: now,
      mtime: now
    };
    await this.dbRequest("put", [pathObj]);
  }
  /**
   * Remove a directory
   * @param options the options for the directory remove
   */
  async rmdir(options) {
    let { path, directory, recursive } = options, fullPath = this.getPath(directory, path), entry = await this.dbRequest("get", [fullPath]);
    if (entry === void 0)
      throw Error("Folder does not exist.");
    if (entry.type !== "directory")
      throw Error("Requested path is not a directory");
    let readDirResult = await this.readdir({ path, directory });
    if (readDirResult.files.length !== 0 && !recursive)
      throw Error("Folder is not empty");
    for (let entry2 of readDirResult.files) {
      let entryPath = `${path}/${entry2.name}`;
      (await this.stat({ path: entryPath, directory })).type === "file" ? await this.deleteFile({ path: entryPath, directory }) : await this.rmdir({ path: entryPath, directory, recursive });
    }
    await this.dbRequest("delete", [fullPath]);
  }
  /**
   * Return a list of files from the directory (not recursive)
   * @param options the options for the readdir operation
   * @return a promise that resolves with the readdir directory listing result
   */
  async readdir(options) {
    let path = this.getPath(options.directory, options.path), entry = await this.dbRequest("get", [path]);
    if (options.path !== "" && entry === void 0)
      throw Error("Folder does not exist.");
    let entries = await this.dbIndexRequest("by_folder", "getAllKeys", [IDBKeyRange.only(path)]);
    return { files: await Promise.all(entries.map(async (e) => {
      let subEntry = await this.dbRequest("get", [e]);
      return subEntry === void 0 && (subEntry = await this.dbRequest("get", [e + "/"])), {
        name: e.substring(path.length + 1),
        type: subEntry.type,
        size: subEntry.size,
        ctime: subEntry.ctime,
        mtime: subEntry.mtime,
        uri: subEntry.path
      };
    })) };
  }
  /**
   * Return full File URI for a path and directory
   * @param options the options for the stat operation
   * @return a promise that resolves with the file stat result
   */
  async getUri(options) {
    let path = this.getPath(options.directory, options.path), entry = await this.dbRequest("get", [path]);
    return entry === void 0 && (entry = await this.dbRequest("get", [path + "/"])), {
      uri: entry?.path || path
    };
  }
  /**
   * Return data about a file
   * @param options the options for the stat operation
   * @return a promise that resolves with the file stat result
   */
  async stat(options) {
    let path = this.getPath(options.directory, options.path), entry = await this.dbRequest("get", [path]);
    if (entry === void 0 && (entry = await this.dbRequest("get", [path + "/"])), entry === void 0)
      throw Error("Entry does not exist.");
    return {
      name: entry.path.substring(path.length + 1),
      type: entry.type,
      size: entry.size,
      ctime: entry.ctime,
      mtime: entry.mtime,
      uri: entry.path
    };
  }
  /**
   * Rename a file or directory
   * @param options the options for the rename operation
   * @return a promise that resolves with the rename result
   */
  async rename(options) {
    await this._copy(options, !0);
  }
  /**
   * Copy a file or directory
   * @param options the options for the copy operation
   * @return a promise that resolves with the copy result
   */
  async copy(options) {
    return this._copy(options, !1);
  }
  async requestPermissions() {
    return { publicStorage: "granted" };
  }
  async checkPermissions() {
    return { publicStorage: "granted" };
  }
  /**
   * Function that can perform a copy or a rename
   * @param options the options for the rename operation
   * @param doRename whether to perform a rename or copy operation
   * @return a promise that resolves with the result
   */
  async _copy(options, doRename = !1) {
    let { toDirectory } = options, { to, from, directory: fromDirectory } = options;
    if (!to || !from)
      throw Error("Both to and from must be provided");
    toDirectory || (toDirectory = fromDirectory);
    let fromPath = this.getPath(fromDirectory, from), toPath = this.getPath(toDirectory, to);
    if (fromPath === toPath)
      return {
        uri: toPath
      };
    if (isPathParent(fromPath, toPath))
      throw Error("To path cannot contain the from path");
    let toObj;
    try {
      toObj = await this.stat({
        path: to,
        directory: toDirectory
      });
    } catch {
      let toPathComponents = to.split("/");
      toPathComponents.pop();
      let toPath2 = toPathComponents.join("/");
      if (toPathComponents.length > 0 && (await this.stat({
        path: toPath2,
        directory: toDirectory
      })).type !== "directory")
        throw new Error("Parent directory of the to path is a file");
    }
    if (toObj && toObj.type === "directory")
      throw new Error("Cannot overwrite a directory with a file");
    let fromObj = await this.stat({
      path: from,
      directory: fromDirectory
    }), updateTime = async (path, ctime2, mtime) => {
      let fullPath = this.getPath(toDirectory, path), entry = await this.dbRequest("get", [fullPath]);
      entry.ctime = ctime2, entry.mtime = mtime, await this.dbRequest("put", [entry]);
    }, ctime = fromObj.ctime ? fromObj.ctime : Date.now();
    switch (fromObj.type) {
      // The "from" object is a file
      case "file": {
        let file = await this.readFile({
          path: from,
          directory: fromDirectory
        });
        doRename && await this.deleteFile({
          path: from,
          directory: fromDirectory
        });
        let encoding;
        !(file.data instanceof Blob) && !this.isBase64String(file.data) && (encoding = Encoding.UTF8);
        let writeResult = await this.writeFile({
          path: to,
          directory: toDirectory,
          data: file.data,
          encoding
        });
        return doRename && await updateTime(to, ctime, fromObj.mtime), writeResult;
      }
      case "directory": {
        if (toObj)
          throw Error("Cannot move a directory over an existing object");
        try {
          await this.mkdir({
            path: to,
            directory: toDirectory,
            recursive: !1
          }), doRename && await updateTime(to, ctime, fromObj.mtime);
        } catch {
        }
        let contents = (await this.readdir({
          path: from,
          directory: fromDirectory
        })).files;
        for (let filename of contents)
          await this._copy({
            from: `${from}/${filename.name}`,
            to: `${to}/${filename.name}`,
            directory: fromDirectory,
            toDirectory
          }, doRename);
        doRename && await this.rmdir({
          path: from,
          directory: fromDirectory
        });
      }
    }
    return {
      uri: toPath
    };
  }
  isBase64String(str) {
    try {
      return btoa(atob(str)) == str;
    } catch {
      return !1;
    }
  }
};
FilesystemWeb._debug = !0;
export {
  FilesystemWeb
};
