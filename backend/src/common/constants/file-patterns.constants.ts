export const FILE_PATTERNS = {
  PACKAGE_MANAGERS: {
    npm: ['package.json', 'package-lock.json'],
    yarn: ['package.json', 'yarn.lock'],
    pnpm: ['package.json', 'pnpm-lock.yaml'],
    pip: ['requirements.txt', 'requirements.lock'],
    pipenv: ['Pipfile', 'Pipfile.lock'],
    poetry: ['pyproject.toml', 'poetry.lock'],
    gem: ['Gemfile', 'Gemfile.lock'],
    cargo: ['Cargo.toml', 'Cargo.lock'],
    composer: ['composer.json', 'composer.lock'],
    'go-mod': ['go.mod', 'go.sum'],
  },
  
  CONFIG_FILES: {
    javascript: ['.eslintrc.js', '.eslintrc.json', '.prettierrc', 'tsconfig.json'],
    python: ['setup.py', 'setup.cfg', '.flake8', 'tox.ini'],
    docker: ['Dockerfile', 'docker-compose.yml', '.dockerignore'],
    ci_cd: ['.github/workflows', '.gitlab-ci.yml', '.travis.yml', 'circle.yml'],
  },
  
  IGNORE_PATTERNS: [
    'node_modules',
    '.git',
    '.DS_Store',
    '*.log',
    'dist',
    'build',
    '.env*',
    'coverage',
    '.nyc_output',
  ],
};