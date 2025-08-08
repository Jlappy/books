// plopfile.js
module.exports = function (plop) {
    plop.setGenerator('component', {
        description: 'Tạo một React component mới với TypeScript',
        prompts: [
            {
                type: 'input',
                name: 'name',
                message: 'Tên component của bạn là gì?',
            },
            {
                type: 'list',
                name: 'type',
                message: 'Loại component (common, layout, specific)?',
                choices: ['common', 'layout', 'specific'],
                default: 'common',
            },
        ],
        actions: [
            {
                type: 'add',
                path: 'src/components/{{type}}/{{pascalCase name}}/{{pascalCase name}}.tsx', // Thay đổi sang .tsx
                templateFile: 'plop-templates/component/component.tsx.hbs', // Sử dụng template .tsx
            },
            {
                type: 'add',
                path: 'src/components/{{type}}/{{pascalCase name}}/{{pascalCase name}}.module.css',
                templateFile: 'plop-templates/component/component.module.css.hbs',
            },
            {
                type: 'add',
                path: 'src/components/{{type}}/{{pascalCase name}}/index.ts', // Thay đổi sang .ts
                templateFile: 'plop-templates/component/index.ts.hbs', // Sử dụng template .ts
            },
        ],
    });

    // Bạn có thể thêm các generator khác cho pages, hooks, contexts, v.v.
    plop.setGenerator('page', {
        description: 'Tạo một trang (page) mới với TypeScript',
        prompts: [
            {
                type: 'input',
                name: 'name',
                message: 'Tên trang của bạn là gì?',
            },
        ],
        actions: [
            {
                type: 'add',
                path: 'src/pages/{{pascalCase name}}Page/{{pascalCase name}}Page.tsx',
                templateFile: 'plop-templates/page/page.tsx.hbs',
            },
            {
                type: 'add',
                path: 'src/pages/{{pascalCase name}}Page/{{pascalCase name}}Page.module.css',
                templateFile: 'plop-templates/page/page.module.css.hbs',
            },
        ],
    });
};