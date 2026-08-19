const fs = require('fs');

const html = fs.readFileSync('scratch/homepage-version-2.html', 'utf8');
const templateMatch = html.match(/<script type="__bundler\/template">\s*([\s\S]*?)\s*<\/script>/);

if (templateMatch) {
  const template = JSON.parse(templateMatch[1]);
  fs.writeFileSync('scratch/extracted/template.html', template);
  console.log('Extracted template.html');
} else {
  console.log('Template not found');
}
