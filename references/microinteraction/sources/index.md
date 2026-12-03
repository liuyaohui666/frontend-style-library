# 离线复查 Shoelace 取样

[Shoelace 2.20.1 官方发行包](shoelace-2.20.1.tgz)与这轮取样使用的 npm 压缩包逐字节相同，SHA-256 为 `8d213fdff247fe42c90a9d613b1f75fc81f91018a5cee532e92e19e3da5478d5`。包内保留源码分发许可 `package/LICENSE.md` 以及自带图标的许可。[发行来源](https://registry.npmjs.org/@shoelace-style/shoelace/-/shoelace-2.20.1.tgz)

选一份[按钮取样页](../cases/button/fixture.html)、[开关取样页](../cases/switch/fixture.html)或[标签取样页](../cases/tabs/fixture.html)。将它和发行包复制到一个空的临时目录，进入该目录执行以下两条命令。解包会生成名为 package 的子目录。

```sh
tar -xzf shoelace-2.20.1.tgz
python -m http.server 8000 --bind 127.0.0.1
```

浏览器访问 `http://127.0.0.1:8000/fixture.html?local=1`。这个参数让主题和组件从本地 package/cdn/ 加载。页面底部的事件记录与棕色指针圈属于取样工具，交互部件来自发行包。用完可按 Ctrl+C 结束服务器。仅观看实录或操作教学练习时，双击相应入口即可。
