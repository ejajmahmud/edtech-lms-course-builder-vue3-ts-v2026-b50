# Production Container Build for edtech-lms-course-builder-vue3-ts-v2026-b50
FROM alpine:3.19
RUN apk add --no-cache bash curl ca-certificates
WORKDIR /app
COPY . /app
EXPOSE 8080 3000
CMD ["echo", "edtech-lms-course-builder-vue3-ts-v2026-b50 production container initialised and ready."]
