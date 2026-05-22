# 真实农业图片与视频素材替换包

这个包可以直接复制到你的项目根目录 `G:\FVmarkets\agri-chain-platform`。

## 包内内容

```txt
frontend/public/picture/   真实农业图片素材
frontend/public/video/     5 秒 MP4 视频素材
media-map.json             商品、直播、产业链节点素材路径映射
tools/download_real_videos.ps1  下载真实拍摄视频并裁剪为 5 秒的脚本
ATTRIBUTION.md             素材来源与许可说明
```

## 重要说明

`picture` 文件夹中的图片来自公开的 Wikimedia Commons 素材。

`video` 文件夹里的 MP4 是 5 秒可播放视频文件，用于立刻替换你网页上的直播占位图。它们由真实农业图片生成，能解决网页中视频区域没有文件的问题。

如果你必须使用“真实拍摄动态视频”，请运行：

```powershell
cd G:\FVmarkets\agri-chain-platform
powershell -ExecutionPolicy Bypass -File .\tools\download_real_videos.ps1
```

脚本会下载 Wikimedia Commons 的真实视频源并裁剪为 5 秒 MP4 覆盖 `frontend/public/video/` 中的文件。

如果提示没有 ffmpeg，请先安装：

```powershell
winget install Gyan.FFmpeg
```

## 如何让 VS Code AI 替换项目路径

把下面提示词发给 VS Code AI：

```txt
请读取项目根目录 media-map.json，并修改 frontend/src/api/seedData.js：

1. 把商品数据里的 cover 和 images 从 /images/*.svg 替换为 media-map.json 中 productCovers 对应的 /picture/*.jpg。
2. 如果某个商品 id 没有完全匹配，请根据商品所属 chainId 使用 fallbackByChain。
3. 把直播排班数据里的 previewVideoUrl 替换为 media-map.json 中 liveVideos 对应的 /video/*.mp4。
4. 把产业链节点数据里的 videoUrl 替换为 media-map.json 中 chainNodeVideos 对应的 /video/*.mp4。
5. 不要写 G:\ 这种本地绝对路径，前端引用必须使用 /picture/xxx.jpg 和 /video/xxx.mp4。
6. 修改完成后运行 npm run build，确保项目可构建。
```

## 手动更新网站流程

```powershell
cd G:\FVmarkets\agri-chain-platform\frontend
npm run build

cd G:\FVmarkets\agri-chain-platform
if (Test-Path docs) { Remove-Item -Recurse -Force docs }
Copy-Item -Recurse frontend\dist docs

git add .
git commit -m "replace placeholder media assets"
git push
```
