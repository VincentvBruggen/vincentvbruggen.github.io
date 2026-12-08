export function isYouTubeUrl(url: string): boolean {
    return url.includes('youtube.com') || url.includes('youtu.be');
}

export function getYouTubeVideoId(url: string): string | null {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
}

export function isVideoFile(url: string): boolean {
    const cleanUrl = url.split(/[?#]/)[0].toLowerCase();
    return cleanUrl.endsWith('.mp4') || cleanUrl.endsWith('.webm');
}

export function isGifFile(url: string): boolean {
    const cleanUrl = url.split(/[?#]/)[0].toLowerCase();
    return cleanUrl.endsWith('.gif');
}
