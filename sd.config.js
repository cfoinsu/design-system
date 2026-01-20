// sd.config.js
export default {
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/styles/', // 변환된 파일이 저장될 위치
      files: [
        {
          destination: 'variables.css', // 생성될 파일 이름
          format: 'css/variables',
        },
      ],
    },
  },
};