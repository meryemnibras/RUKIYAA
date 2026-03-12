export interface SurahData {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    revelationType: string;
    numberOfAyahs: number;
    ayahs: Ayah[];
}

export interface Ayah {
    number: number;
    text: string;
    numberInSurah: number;
    juz: number;
    manzil: number;
    page: number;
    ruku: number;
    hizbQuarter: number;
    sajda: boolean | object;
}

export interface SurahMeta {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: string;
}

/**
 * Fetch a specific Surah by its number using the AlQuran.cloud API (quran-uthmani edition)
 */
export async function getSurah(surahNumber: number): Promise<SurahData | null> {
    const maxRetries = 3;
    let delay = 1000; // Start with 1s delay

    for (let attempt = 0; attempt < maxRetries; attempt++) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

        try {
            const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`, {
                next: { revalidate: 86400 },
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (response.status === 429) { // Too Many Requests
                console.warn(`Rate limited for surah ${surahNumber}, retrying in ${delay}ms...`);
                await new Promise(resolve => setTimeout(resolve, delay));
                delay *= 2; // Exponential backoff
                continue;
            }

            if (!response.ok) {
                console.error(`Failed to fetch surah ${surahNumber}: ${response.statusText}`);
                return null;
            }

            const data = await response.json();
            return data.data;
        } catch (error: any) {
            clearTimeout(timeoutId);
            if (error.name === 'AbortError') {
                console.error(`Fetch for surah ${surahNumber} timed out`);
            } else {
                console.error(`Error fetching surah ${surahNumber} (Attempt ${attempt + 1}):`, error);
            }

            if (attempt === maxRetries - 1) return null;
            await new Promise(resolve => setTimeout(resolve, delay));
            delay *= 2;
        }
    }
    return null;
}

/**
 * Get all Surahs metadata (names, numbers, etc.)
 */
export async function getAllSurahs(): Promise<SurahMeta[] | null> {
    try {
        const response = await fetch('https://api.alquran.cloud/v1/meta', {
            next: { revalidate: 86400 }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch surah list');
        }

        const data = await response.json();
        return data.data.surahs.references;
    } catch (error) {
        console.error("Error fetching surah list:", error);
        return null;
    }
}
