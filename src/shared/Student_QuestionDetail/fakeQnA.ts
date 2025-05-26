export const sampleData = Array.from({ length: 5 }, (_, i) => ({
        id: `${i + 1}`,
        question: `Câu hỏi mẫu số ${i + 1}: Khi học thực hành lái xe, học viên cần lưu ý gì?`,
        author: `Người hỏi ${i + 1}`,
        date: `20/0${(i % 9) + 1}/2025`,
    }));