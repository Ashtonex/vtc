npx -y create-next-app@latest temp_project --ts --eslint --no-tailwind --app --no-src-dir --import-alias "@/*" --use-npm
Get-ChildItem -Path temp_project -Force | Move-Item -Destination . -Force
Remove-Item -Path temp_project -Force
