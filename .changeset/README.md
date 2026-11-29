# Changesets

Tạo file changeset cho thay đổi cần release:

```bash
npm run changeset
```

Sau khi merge vào `main`, workflow release sẽ tự mở/cập nhật PR version bump và changelog. Khi PR đó được merge, workflow sẽ tạo tag và GitHub Release.
