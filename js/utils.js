// 工具函数
const utils = {
    // 验证邮箱
    validateEmail: function(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    // 验证手机号
    validatePhone: function(phone) {
        const regex = /^1[3-9]\d{9}$/;
        return regex.test(phone);
    },

    // 验证密码强度
    validatePassword: function(password) {
        // 至少6位，包含字母和数字，允许特殊字符
        const regex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/;
        return regex.test(password);
    },

    // 验证用户名
    validateUsername: function(username) {
        // 2-16位字母、数字或下划线
        const regex = /^[a-zA-Z0-9_]{2,16}$/;
        return regex.test(username);
    },

    // 获取URL参数
    getUrlParams: function() {
        const params = {};
        const url = window.location.search.substring(1);
        const pairs = url.split('&');
        pairs.forEach(pair => {
            const [key, value] = pair.split('=');
            params[key] = decodeURIComponent(value);
        });
        return params;
    },

    // 设置Cookie
    setCookie: function(name, value, days) {
        let expires = '';
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = `; expires=${date.toUTCString()}`;
        }
        document.cookie = `${name}=${value || ''}${expires}; path=/`;
    },

    // 获取Cookie
    getCookie: function(name) {
        const nameEQ = `${name}=`;
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i];
            while (cookie.charAt(0) === ' ') {
                cookie = cookie.substring(1);
            }
            if (cookie.indexOf(nameEQ) === 0) {
                return cookie.substring(nameEQ.length, cookie.length);
            }
        }
        return null;
    },

    // 删除Cookie
    deleteCookie: function(name) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
    },

    // 显示通知
    showNotification: function(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    },

    // 显示模态框
    showModal: function(title, content, callback) {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>${title}</h3>
                <p>${content}</p>
                <button class="btn btn-primary" onclick="this.closest('.modal').remove(); ${callback ? callback : ''}">确定</button>
            </div>
        `;
        document.body.appendChild(modal);
    },

    // 格式化时间
    formatDate: function(date) {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    },

    // 防抖函数
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // 生成随机ID
    generateId: function() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
};

// 本地存储操作
const storage = {
    // 获取用户数据
    getUser: function() {
        const userData = localStorage.getItem('currentUser');
        return userData ? JSON.parse(userData) : null;
    },

    // 保存用户数据
    setUser: function(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    },

    // 清除用户数据
    clearUser: function() {
        localStorage.removeItem('currentUser');
    },

    // 获取所有用户列表
    getUsers: function() {
        const usersData = localStorage.getItem('users');
        return usersData ? JSON.parse(usersData) : [];
    },

    // 保存用户到用户列表
    addUser: function(user) {
        const users = this.getUsers();
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
    },

    // 获取购物车
    getCart: function() {
        const cartData = localStorage.getItem('cart');
        return cartData ? JSON.parse(cartData) : [];
    },

    // 保存购物车
    setCart: function(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    },

    // 添加商品到购物车
    addToCart: function(product) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
        } else {
            cart.push({ ...product, quantity: product.quantity || 1 });
        }
        this.setCart(cart);
    },

    // 从购物车移除商品
    removeFromCart: function(productId) {
        const cart = this.getCart();
        const filtered = cart.filter(item => item.id !== productId);
        this.setCart(filtered);
    },

    // 更新购物车商品数量
    updateCartQuantity: function(productId, quantity) {
        const cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.setCart(cart);
            }
        }
    },

    // 清空购物车
    clearCart: function() {
        localStorage.removeItem('cart');
    },

    // 获取订单列表
    getOrders: function() {
        const ordersData = localStorage.getItem('orders');
        return ordersData ? JSON.parse(ordersData) : [];
    },

    // 保存订单
    saveOrder: function(order) {
        const orders = this.getOrders();
        orders.unshift(order);
        localStorage.setItem('orders', JSON.stringify(orders));
    },

    // 获取留言列表
    getMessages: function() {
        const messagesData = localStorage.getItem('messages');
        return messagesData ? JSON.parse(messagesData) : [];
    },

    // 保存留言
    saveMessage: function(message) {
        const messages = this.getMessages();
        messages.unshift(message);
        localStorage.setItem('messages', JSON.stringify(messages));
    }
};

// 模拟数据
const mockData = {
    cats: [
        {
            id: 1,
            name: '橘子',
            age: '2岁',
            breed: '橘猫',
            personality: '温顺粘人',
            description: '橘猫中的战斗机，最喜欢吃零食，一听到开罐头的声音就会飞奔过来。',
            image: 'images/橘子.jpg',
            availableTime: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '19:00', '20:00']
        },
        {
            id: 2,
            name: '雪球',
            age: '1岁',
            breed: '英短',
            personality: '高冷傲娇',
            description: '纯白的毛发像雪一样，虽然看起来高冷，但其实很喜欢被抚摸下巴。',
            image: 'images/雪球.jpg',
            availableTime: ['10:00', '11:00', '12:00', '14:00', '15:00', '18:00', '19:00', '20:00']
        },
        {
            id: 3,
            name: '黑炭',
            age: '3岁',
            breed: '黑猫',
            personality: '活泼好动',
            description: '全身漆黑发亮，眼睛像绿宝石一样，最喜欢玩逗猫棒。',
            image: 'images/黑炭.jpg',
            availableTime: ['10:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '20:00']
        },
        {
            id: 4,
            name: '花花',
            age: '2岁',
            breed: '三花猫',
            personality: '聪明伶俐',
            description: '三色毛发搭配得恰到好处，会各种小把戏，是店里的明星猫。',
            image: 'images/花花.jpg',
            availableTime: ['11:00', '12:00', '14:00', '16:00', '17:00', '19:00', '20:00']
        },
        {
            id: 5,
            name: '年糕',
            age: '1岁',
            breed: '布偶猫',
            personality: '温柔似水',
            description: '蓝眼睛像大海一样深邃，性格超级温柔，任人揉捏。',
            image: 'images/年糕.jpg',
            availableTime: ['10:00', '11:00', '14:00', '15:00', '17:00', '18:00', '19:00']
        },
        {
            id: 6,
            name: '虎斑',
            age: '4岁',
            breed: '美短',
            personality: '忠诚护主',
            description: '标准的美国短毛猫，虎斑花纹非常漂亮，对主人非常忠诚。',
            image: 'images/虎斑.jpg',
            availableTime: ['12:00', '13:00', '15:00', '16:00', '18:00', '19:00', '20:00']
        }
    ],

    coffees: [
        {
            id: 1,
            name: '拿铁',
            price: 28,
            originalPrice: 35,
            description: '香浓咖啡与丝滑牛奶的完美结合',
            image: 'images/拿铁.png',
            category: '咖啡',
            stock: 100
        },
        {
            id: 2,
            name: '卡布奇诺',
            price: 30,
            originalPrice: 38,
            description: '浓郁奶泡与咖啡的经典搭配',
            image: 'images/卡布奇诺.png',
            category: '咖啡',
            stock: 80
        },
        {
            id: 3,
            name: '摩卡',
            price: 32,
            originalPrice: 40,
            description: '巧克力与咖啡的甜蜜邂逅',
            image: 'images/摩卡.png',
            category: '咖啡',
            stock: 60
        },
        {
            id: 4,
            name: '美式咖啡',
            price: 22,
            originalPrice: 28,
            description: '纯粹的咖啡享受，简单却回味无穷',
            image: 'images/美式咖啡.png',
            category: '咖啡',
            stock: 120
        },
        {
            id: 5,
            name: '抹茶拿铁',
            price: 30,
            originalPrice: 36,
            description: '日式抹茶与牛奶的清新组合',
            image: 'images/抹茶拿铁.png',
            category: '饮品',
            stock: 50
        },
        {
            id: 6,
            name: '草莓奶昔',
            price: 26,
            originalPrice: 32,
            description: '新鲜草莓制成的香甜奶昔',
            image: 'images/草莓奶昔.png',
            category: '饮品',
            stock: 40
        },
        {
            id: 7,
            name: '提拉米苏',
            price: 28,
            originalPrice: 35,
            description: '意大利经典甜品，咖啡与马斯卡彭的完美融合',
            image: 'images/提拉米苏.png',
            category: '甜品',
            stock: 30
        },
        {
            id: 8,
            name: '猫爪蛋糕',
            price: 22,
            originalPrice: 28,
            description: '可爱的猫爪造型，松软可口',
            image: 'images/猫爪蛋糕.png',
            category: '甜品',
            stock: 50
        }
    ],

    flashSales: [
        {
            id: 101,
            name: '限时特惠拿铁',
            originalPrice: 35,
            salePrice: 19.9,
            image: 'images/拿铁.png',
            endTime: Date.now() + 2 * 60 * 60 * 1000,
            stock: 50,
            sold: 32
        },
        {
            id: 102,
            name: '猫爪蛋糕秒杀',
            originalPrice: 28,
            salePrice: 12.9,
            image: 'images/猫爪蛋糕.png',
            endTime: Date.now() + 5 * 60 * 60 * 1000,
            stock: 30,
            sold: 25
        },
        {
            id: 103,
            name: '双人咖啡套餐',
            originalPrice: 70,
            salePrice: 39.9,
            image: 'images/拿铁.png',
            endTime: Date.now() + 8 * 60 * 60 * 1000,
            stock: 20,
            sold: 15
        },
        {
            id: 104,
            name: '抹茶拿铁特惠',
            originalPrice: 36,
            salePrice: 18.9,
            image: 'images/抹茶拿铁.png',
            endTime: Date.now() + 3 * 60 * 60 * 1000,
            stock: 40,
            sold: 28
        }
    ],

    carouselImages: [
        {
            id: 1,
            image: 'images/猫咖环境.jpg',
            title: '温馨猫咖环境'
        },
        {
            id: 2,
            image: 'images/猫咪互动.jpg',
            title: '可爱猫咪互动'
        },
        {
            id: 3,
            image: 'images/咖啡甜品.png',
            title: '精美咖啡甜品'
        },
        {
            id: 4,
            image: 'images/欢乐时光.png',
            title: '欢乐时光'
        }
    ],

    messages: [
        {
            id: 1,
            username: '爱猫人士',
            content: '店里的猫咪都好可爱！尤其是橘子，太胖了哈哈',
            time: '2024-01-15 14:30',
            avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cat%20avatar%20cartoon%20style&image_size=square'
        },
        {
            id: 2,
            username: '咖啡控',
            content: '拿铁的味道很棒，下次还来！',
            time: '2024-01-14 16:20',
            avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=coffee%20cup%20avatar%20cartoon%20style&image_size=square'
        },
        {
            id: 3,
            username: '萌新',
            content: '第一次来，环境很干净，猫咪也很亲人',
            time: '2024-01-13 10:15',
            avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20kitten%20avatar%20cartoon%20style&image_size=square'
        },
        {
            id: 4,
            username: '常客',
            content: '每周都会来一次，已经成为我的固定放松地点了',
            time: '2024-01-12 18:45',
            avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=happy%20face%20avatar%20cartoon%20style&image_size=square'
        },
        {
            id: 5,
            username: '甜品爱好者',
            content: '猫爪蛋糕太可爱了，味道也很好！',
            time: '2024-01-11 15:00',
            avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cake%20slice%20avatar%20cartoon%20style&image_size=square'
        }
    ],

    users: [
        {
            id: 1,
            username: 'admin',
            password: 'Admin@123',
            email: 'admin@neko.com',
            phone: '13800138000',
            role: 'admin'
        },
        {
            id: 2,
            username: 'user1',
            password: 'User1@123',
            email: 'user1@neko.com',
            phone: '13900139000',
            role: 'user'
        }
    ]
};

// 导出到全局
window.utils = utils;
window.storage = storage;
window.mockData = mockData;
