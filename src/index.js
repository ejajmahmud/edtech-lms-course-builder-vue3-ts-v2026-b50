const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'edtech-lms-course-builder-vue3-ts-v2026-b50',
        category: 'EdTech Interactive LMS & Course Builder',
        tech: 'TypeScript / Vue 3 & Pinia',
        status: 'OPERATIONAL',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[edtech-lms-course-builder-vue3-ts-v2026-b50] Server running on port ${PORT}`);
});
