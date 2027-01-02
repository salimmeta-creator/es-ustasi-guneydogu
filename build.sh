#!/bin/sh
# src/ parçalarını tek index.html dosyasında birleştirir
cd "$(dirname "$0")/src" && cat head.html body.html model.js icons.js camp.js env.js logo.js ui.js intro.js foot.html > ../index.html
