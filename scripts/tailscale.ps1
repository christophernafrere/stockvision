tailscale serve reset

tailscale serve --bg --set-path=/ 3000
tailscale serve --bg --set-path=/api 4000

tailscale serve status