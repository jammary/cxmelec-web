# 快速部署指南

服务器信息：
- IP: 120.26.223.40
- 用户: root
- 项目路径: /var/www/xinpian-web

## 方式一：自动部署（推荐）

在本地 PowerShell 中运行：

```powershell
cd d:\project\xinpian-website
.\deploy-full.ps1
```

这个脚本会自动：
1. 创建远程目录
2. 上传项目文件
3. 安装依赖
4. 构建项目
5. 启动 PM2

## 方式二：手动部署

### 1. 上传项目

```powershell
# 在本地 PowerShell 运行
cd d:\project\xinpian-website
.\upload.ps1
```

### 2. SSH 连接服务器

```bash
ssh root@120.26.223.40
```

### 3. 部署项目

```bash
cd /var/www/xinpian-web
chmod +x deploy.sh
./deploy.sh
```

## 方式三：使用 Git（如果有仓库）

```bash
# 在服务器上
cd /var/www/xinpian-web
git clone your-repository-url .
chmod +x deploy.sh
./deploy.sh
```

## 配置 Nginx（可选）

如果想通过 80 端口访问：

```bash
# 安装 Nginx
sudo apt install nginx -y

# 复制配置文件
sudo cp /var/www/xinpian-web/nginx.conf /etc/nginx/sites-available/xinpian
sudo ln -s /etc/nginx/sites-available/xinpian /etc/nginx/sites-enabled/

# 测试并重启
sudo nginx -t
sudo systemctl restart nginx
```

## 常用命令

```bash
# 查看应用状态
pm2 status

# 查看日志
pm2 logs xinpian-website

# 重启应用
pm2 restart xinpian-website

# 停止应用
pm2 stop xinpian-website

# 查看实时日志
pm2 logs xinpian-website --lines 100

# 监控
pm2 monit
```

## 更新项目

### 方法一：使用上传脚本

```powershell
# 本地运行
cd d:\project\xinpian-website
.\deploy-full.ps1
```

### 方法二：手动更新

```bash
# 连接服务器
ssh root@120.26.223.40

# 更新
cd /var/www/xinpian-web
./deploy.sh
```

### 方法三：使用 Git

```bash
ssh root@120.26.223.40
cd /var/www/xinpian-web
git pull
./deploy.sh
```

## 访问网站

- 直接访问: http://120.26.223.40:3000
- 通过 Nginx（配置后）: http://120.26.223.40

## 故障排查

### 无法访问

```bash
# 检查应用是否运行
pm2 status

# 查看日志
pm2 logs xinpian-website

# 检查端口
sudo netstat -tlnp | grep 3000

# 重启应用
pm2 restart xinpian-website
```

### 端口被占用

```bash
# 查找占用端口的进程
sudo lsof -i :3000

# 或者
sudo netstat -tlnp | grep 3000

# 杀死进程
sudo kill -9 <PID>
```

### 内存不足

```bash
# 查看内存
free -h

# 清理 PM2 日志
pm2 flush

# 限制日志大小（在 ecosystem.config.js 中已配置）
```

## 防火墙设置

确保开放端口：

```bash
# Ubuntu UFW
sudo ufw allow 3000/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# 或在阿里云控制台配置安全组
# 添加规则：入方向，TCP，3000/80/443
```

## 环境变量

如需配置环境变量，创建 `.env.production`：

```bash
cd /var/www/xinpian-web
nano .env.production
```

然后重启应用：
```bash
pm2 restart xinpian-website
```
