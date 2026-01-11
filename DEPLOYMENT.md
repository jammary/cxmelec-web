# 阿里云部署指南

## 前置条件

- 阿里云 ECS 实例（建议配置：2核4G及以上）
- 操作系统：Ubuntu 20.04/22.04 或 CentOS 7/8
- 已开放端口：80 (HTTP), 443 (HTTPS), 3000 (备用)

## 一、连接到服务器

```bash
ssh root@your-server-ip
```

## 二、安装 Node.js 和 npm

### Ubuntu/Debian
```bash
# 更新系统
sudo apt update
sudo apt upgrade -y

# 安装 Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 验证安装
node -v
npm -v
```

### CentOS/AliyunLinux
```bash
# 更新系统
sudo yum update -y

# 安装 Node.js 20.x
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install -y nodejs

# 验证安装
node -v
npm -v
```

## 三、安装 Git

```bash
# Ubuntu/Debian
sudo apt install git -y

# CentOS
sudo yum install git -y
```

## 四、安装 PM2

```bash
sudo npm install -g pm2
```

## 五、部署项目

### 1. 创建项目目录
```bash
cd /var/www
sudo mkdir -p xinpian-website
sudo chown -R $USER:$USER xinpian-website
cd xinpian-website
```

### 2. 从本地上传项目

#### 方式一：使用 Git（推荐）
如果项目已经推送到 Git 仓库：
```bash
git clone your-git-repository-url .
```

#### 方式二：使用 SCP 从本地上传
在本地电脑打开 PowerShell：
```powershell
# 压缩项目（排除 node_modules 和 .next）
cd d:\project\xinpian-website
tar --exclude='node_modules' --exclude='.next' --exclude='.git' -czf xinpian-website.tar.gz .

# 上传到服务器
scp xinpian-website.tar.gz root@your-server-ip:/var/www/xinpian-website/

# 在服务器上解压
ssh root@your-server-ip
cd /var/www/xinpian-website
tar -xzf xinpian-website.tar.gz
rm xinpian-website.tar.gz
```

#### 方式三：使用 rsync（更高效）
```bash
# 在本地电脑执行
rsync -avz --exclude 'node_modules' --exclude '.next' --exclude '.git' \
  d:/project/xinpian-website/ root@your-server-ip:/var/www/xinpian-website/
```

### 3. 安装依赖
```bash
cd /var/www/xinpian-website
npm install
```

### 4. 构建项目
```bash
npm run build
```

## 六、使用 PM2 启动应用

### 1. 创建 PM2 配置文件

创建 `ecosystem.config.js`：
```bash
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'xinpian-website',
    script: 'node_modules/next/dist/bin/next',
    args: 'start -p 3000',
    cwd: '/var/www/xinpian-website',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: '/var/log/pm2/xinpian-website-error.log',
    out_file: '/var/log/pm2/xinpian-website-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G'
  }]
};
EOF
```

### 2. 创建日志目录
```bash
sudo mkdir -p /var/log/pm2
sudo chown -R $USER:$USER /var/log/pm2
```

### 3. 启动应用
```bash
pm2 start ecosystem.config.js
```

### 4. PM2 常用命令
```bash
# 查看应用状态
pm2 status

# 查看日志
pm2 logs xinpian-website

# 重启应用
pm2 restart xinpian-website

# 停止应用
pm2 stop xinpian-website

# 删除应用
pm2 delete xinpian-website

# 保存 PM2 配置
pm2 save

# 设置 PM2 开机自启
pm2 startup
# 然后执行输出的命令
```

## 七、安装和配置 Nginx

### 1. 安装 Nginx
```bash
# Ubuntu/Debian
sudo apt install nginx -y

# CentOS
sudo yum install nginx -y
```

### 2. 配置 Nginx 反向代理

创建网站配置：
```bash
sudo nano /etc/nginx/sites-available/xinpian-website
```

添加以下内容：
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    
    # 日志
    access_log /var/log/nginx/xinpian-access.log;
    error_log /var/log/nginx/xinpian-error.log;
    
    # 客户端最大上传大小
    client_max_body_size 10M;
    
    # 反向代理到 Next.js
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # 超时设置
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # 静态文件缓存
    location /_next/static {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 60m;
        add_header Cache-Control "public, max-age=3600, immutable";
    }
    
    # 图片缓存
    location ~* \.(jpg|jpeg|png|gif|ico|svg|webp)$ {
        proxy_pass http://localhost:3000;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000";
    }
}
```

### 3. 启用站点配置
```bash
# Ubuntu/Debian
sudo ln -s /etc/nginx/sites-available/xinpian-website /etc/nginx/sites-enabled/

# CentOS (直接编辑 nginx.conf 或创建在 conf.d 目录)
sudo cp /etc/nginx/sites-available/xinpian-website /etc/nginx/conf.d/xinpian-website.conf
```

### 4. 测试并重启 Nginx
```bash
# 测试配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx

# 设置开机自启
sudo systemctl enable nginx
```

## 八、配置 SSL 证书（HTTPS）

### 使用 Let's Encrypt 免费证书

```bash
# 安装 Certbot
# Ubuntu/Debian
sudo apt install certbot python3-certbot-nginx -y

# CentOS
sudo yum install certbot python3-certbot-nginx -y

# 申请证书并自动配置
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# 测试自动续期
sudo certbot renew --dry-run
```

证书会自动续期，Certbot 会添加一个 cron 任务。

## 九、配置防火墙

### Ubuntu (UFW)
```bash
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
sudo ufw status
```

### CentOS (Firewalld)
```bash
sudo firewall-cmd --permanent --add-service=ssh
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
sudo firewall-cmd --list-all
```

### 阿里云安全组
在阿里云控制台添加安全组规则：
- 入方向：允许 80/tcp
- 入方向：允许 443/tcp
- 入方向：允许 22/tcp（SSH）

## 十、更新部署脚本

创建一个快速更新脚本：
```bash
cat > /var/www/xinpian-website/deploy.sh << 'EOF'
#!/bin/bash
echo "开始部署..."

# 进入项目目录
cd /var/www/xinpian-website

# 拉取最新代码（如果使用 Git）
# git pull origin main

# 安装依赖
echo "安装依赖..."
npm install

# 构建项目
echo "构建项目..."
npm run build

# 重启 PM2
echo "重启应用..."
pm2 restart xinpian-website

echo "部署完成！"
EOF

chmod +x /var/www/xinpian-website/deploy.sh
```

使用脚本更新：
```bash
cd /var/www/xinpian-website
./deploy.sh
```

## 十一、监控和维护

### 查看应用日志
```bash
# PM2 日志
pm2 logs xinpian-website

# Nginx 日志
sudo tail -f /var/log/nginx/xinpian-access.log
sudo tail -f /var/log/nginx/xinpian-error.log
```

### 性能监控
```bash
# PM2 监控
pm2 monit

# 系统资源
htop  # 需要安装: sudo apt install htop
```

### 备份
```bash
# 创建备份脚本
cat > /var/www/backup.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/xinpian-website"
mkdir -p $BACKUP_DIR

# 备份项目文件
tar -czf $BACKUP_DIR/xinpian-website-$DATE.tar.gz \
    --exclude='node_modules' \
    --exclude='.next' \
    /var/www/xinpian-website

# 保留最近 7 天的备份
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete

echo "备份完成: $BACKUP_DIR/xinpian-website-$DATE.tar.gz"
EOF

chmod +x /var/www/backup.sh

# 添加到 crontab（每天凌晨 2 点备份）
(crontab -l 2>/dev/null; echo "0 2 * * * /var/www/backup.sh") | crontab -
```

## 十二、故障排查

### 应用无法访问
```bash
# 检查应用是否运行
pm2 status

# 检查端口占用
sudo netstat -tlnp | grep 3000

# 查看应用日志
pm2 logs xinpian-website --lines 100

# 检查 Nginx 状态
sudo systemctl status nginx
```

### 内存不足
```bash
# 增加 swap 空间
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

## 访问网站

部署完成后，通过以下方式访问：
- HTTP: http://your-domain.com 或 http://your-server-ip
- HTTPS: https://your-domain.com（配置SSL后）

## 环境变量（如需要）

如果项目需要环境变量，创建 `.env.production`：
```bash
nano /var/www/xinpian-website/.env.production
```

添加需要的环境变量，然后重启应用：
```bash
pm2 restart xinpian-website
```
