curl -G "https://facebook.com" \
  --data-urlencode "fields=id,message,created_time,full_picture,permalink_url" \
  --data-urlencode "limit=100" \
  --data-urlencode "access_token=PEGA_AQUI_TU_TOKEN"
