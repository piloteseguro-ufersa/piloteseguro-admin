module.exports = {
  apps : [{
    script: './node_modules/.bin/next',
    args: 'start -p 3000',
    instances: 8,
    name: 'Pilote_Seguro',
    exec_mode: "cluster"
  }]
};
