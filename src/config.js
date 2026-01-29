
/**
 * m3u8源文件路径
 */
export const inputM3u8Path = "d:\\portal\\ffmpeg\\bin\\m3u8factory\\hyj.m3u8";

/**
 * 工作路径, 将会存放替换后的ts文件
 */
export const workPath = "D:\\portal\\ffmpeg\\bin\\m3u8factory\\work";

/**
 * 导出m3u8路径
 */
export const exportM3u8Path = "D:\\portal\\ffmpeg\\bin\\m3u8factory\\result.m3u8";

/**
 * 判断文件名是否需要处理, 默认实现中无后缀或后缀为ts则不处理, 否则处理
 * @param {string} fileName 输入文件名
 * @returns {Boolean}
 */
export function needDeal(fileName) {
    const ext = fileName.split(".");
    if (ext.length <= 1) return false;
    const extName = ext[ext.length - 1];
    return extName !== "ts";
}

/**
 * 定义如何处理文件, 一般图像文件只需要跳过前四个字节
 * @param {ArrayBuffer} buffer 源文件
 * @returns {Uint8Array}
 */
export function deal(buffer) {
    return new Uint8Array(buffer, 4);
}
