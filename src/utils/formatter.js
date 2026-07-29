export function formatBytes(bytes) {

    if (bytes === 0) return "0 B";

    const units = [
        "B",
        "KB",
        "MB",
        "GB",
        "TB"
    ];

    const i = Math.floor(
        Math.log(bytes) / Math.log(1024)
    );

    const value =
        bytes / Math.pow(1024, i);

    return `${value.toFixed(2)} ${units[i]}`;

}

export function formatNumber(number) {

    return new Intl.NumberFormat().format(number);

}

export function formatPercent(value, total) {

    if (total <= 0) return "0%";

    return `${((value / total) * 100).toFixed(1)}%`;

}

export function formatDuration(milliseconds) {

    const totalSeconds =
        Math.floor(milliseconds / 1000);

    const hours =
        Math.floor(totalSeconds / 3600);

    const minutes =
        Math.floor((totalSeconds % 3600) / 60);

    const seconds =
        totalSeconds % 60;

    const pad = n =>
        String(n).padStart(2, "0");

    if (hours > 0) {

        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

    }

    return `${pad(minutes)}:${pad(seconds)}`;

}

export function formatDate(date = new Date()) {

    return date.toLocaleString();

}