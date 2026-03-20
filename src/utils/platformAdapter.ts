// src/utils/platformAdapter.ts

interface MakePhoneCallOptions {
    phoneNumber: string;
    success?: () => void;
    fail?: (err?: any) => void;
}

interface PlatformAdapter {
    name: string;
    check: () => boolean;
    makePhoneCall: (options: MakePhoneCallOptions) => Promise<void>;
}

// 抖音适配器
const douyinAdapter: PlatformAdapter = {
    name: '抖音',
    check: () => {
        return /douyin|aweme/i.test(navigator.userAgent) && !!window.tt;
    },

    async makePhoneCall(options: MakePhoneCallOptions) {
        return new Promise((resolve, reject) => {
            tt.makePhoneCall({
                phoneNumber: options.phoneNumber,
                success: () => {
                    options.success?.();
                    resolve();
                },
                fail: (err: any) => {
                    reject(err);
                }
            });
        });
    }
};

// 微信适配器
const wechatAdapter: PlatformAdapter = {
    name: '微信',
    check: () => {
        return /micromessenger/i.test(navigator.userAgent) && !!window.wx;
    },

    async makePhoneCall(options: MakePhoneCallOptions) {
        return new Promise((resolve, reject) => {
            wx.makePhoneCall({
                phoneNumber: options.phoneNumber,
                success: () => {
                    options.success?.();
                    resolve();
                },
                fail: (err: any) => {
                    reject(err);
                }
            });
        });
    }
};

// 标准 H5 适配器
const h5Adapter: PlatformAdapter = {
    name: '标准 H5',
    check: () => true, // 兜底适配器

    async makePhoneCall(options: MakePhoneCallOptions) {
        // 如果是抖音环境但没有桥接，直接降级到复制
        if (/douyin|aweme/i.test(navigator.userAgent)) {
            throw new Error('抖音环境无桥接');
        }

        // 创建 a 标签触发 tel: 协议
        const a = document.createElement('a');
        a.href = `tel:${options.phoneNumber}`;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        options.success?.();
    }
};

// 适配器管理器
const adapters = [douyinAdapter, wechatAdapter, h5Adapter];

// 主拨号函数
export async function makePhoneCall(options: MakePhoneCallOptions): Promise<void> {
    // 查找第一个匹配的适配器
    const adapter = adapters.find(a => a.check());

    if (!adapter) {
        throw new Error('没有可用的拨号适配器');
    }

    try {
        await adapter.makePhoneCall(options);
        console.log(`[${adapter.name}] 拨号成功`);
    } catch (err) {
        console.error(`[${adapter.name}] 拨号失败:`, err);
        throw err;
    }
}

// 带自动降级的拨号函数
export async function makePhoneCallWithFallback(
    phoneNumber: string
): Promise<void> {
    const options: MakePhoneCallOptions = {
        phoneNumber
    };

    try {
        // 尝试拨号
        await makePhoneCall(options);
    } catch (err) {
        console.log('拨号失败，降级到复制号码');
        // 降级到复制号码
        await copyToClipboard(phoneNumber);
        showToast('已复制号码');
    }
}

// 复制到剪贴板
async function copyToClipboard(text: string): Promise<void> {
    // 优先使用 Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }

    // 降级到 execCommand
    const input = document.createElement('input');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);

    try {
        input.select();
        const success = document.execCommand('copy');
        if (!success) {
            throw new Error('execCommand 失败');
        }
    } finally {
        document.body.removeChild(input);
    }
}

