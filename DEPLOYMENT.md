# Deployment

A push to `main` deploys the site to two clusters, from `.github/workflows/deployment.yaml`:

| Host | Cloud | Manifests |
| --- | --- | --- |
| `joinus.flymind.ai` | DigitalOcean | `deploy.yaml`, `ingress.yml` |
| `joinus.flymind.ru` | Selectel (RU) | `deploy-selectel.yaml`, `ingress-selectel.yml` |

Both run the Deployment `joinus-fe` and the Service `joinus-fe-service` in the `joinus` namespace
(`namespace.yaml`), from the image `expert-joinus`, built once per registry.

## Pipeline

1. **`checks`**, on every pull request and push: `npm ci`, lint, typecheck, test, build.
2. **`build_and_push_digitalocean`** and **`build_and_push_selectel`**, on pushes to `main`: build
   the image and push it, tagged `YYYY.MM.DD-<run>-<sha7>`.
3. **`deploy_digitalocean`** and **`deploy_selectel`**: write the image into the deploy manifest,
   apply `namespace.yaml`, the deploy manifest and the ingress, then wait for the rollout (5 and 10
   minutes). Each cloud deploys on its own, so one failing never blocks the other.

Runs queue per branch, so the newest push always applies last. The repo is public, and so are its
Actions logs: on failure the jobs print pod status, recent events and the app's last log lines,
never `-o wide` output or `kubectl describe`.

## GitHub secrets

Set in the repo under Settings → Secrets and variables → Actions (adding them needs Admin). The names
and values are the same as in the other FlyMind frontends:

| Secret | What |
| --- | --- |
| `DIGITALOCEAN_ACCESS_TOKEN` | DigitalOcean API token, for doctl's cluster credentials |
| `DOCKER_REGISTRY` | `registry.digitalocean.com/<registry>` |
| `DOCKER_USERNAME`, `DOCKER_ACCESS_TOKEN` | DigitalOcean registry login |
| `KUBECONFIG` | DigitalOcean cluster kubeconfig (doctl exec credentials), base64 |
| `SELECTEL_DOCKER_REGISTRY` | `cr.selcloud.ru/<registry>` |
| `SELECTEL_REGISTRY_USERNAME`, `SELECTEL_REGISTRY_PASSWORD` | Selectel registry login |
| `SELECTEL_KUBECONFIG` | Selectel cluster kubeconfig, base64 |

The image name is not a secret: the workflow fixes it to `expert-joinus`, so a value copied from
another repo can't push over that app's image.

## One-time setup, per cluster

CI applies the namespace on every run. The pull secret holds credentials, so it stays out of this
public repo; create it once per cluster with cluster-admin access, and on DigitalOcean the Issuer too.

**DigitalOcean:**

```bash
kubectl apply -f namespace.yaml

# A read-only pull secret for the registry, under the name deploy.yaml uses:
doctl registry kubernetes-manifest --namespace joinus --name cfe-k8s | kubectl apply -f -

# The Issuer behind ingress.yml:
kubectl apply -f - <<'YAML'
apiVersion: cert-manager.io/v1
kind: Issuer
metadata:
  name: letsencrypt-nginx
  namespace: joinus
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: info@flymind.ai
    privateKeySecretRef:
      name: letsencrypt-nginx-key
    solvers:
      - http01:
          ingress:
            class: nginx
YAML
```

The registry's plan caps how many repositories it holds, and `expert-joinus` is a new one;
`doctl registry get` shows the plan.

**Selectel:**

```bash
kubectl apply -f namespace.yaml

# The pull secret deploy-selectel.yaml uses, with a token for the Selectel registry:
kubectl create secret docker-registry selectel-registry-pull-secret --namespace joinus \
  --docker-server=cr.selcloud.ru --docker-username=<user> --docker-password=<token>
```

`ingress-selectel.yml` uses the cluster-wide `letsencrypt-prod` ClusterIssuer that the other
FlyMind `.ru` sites use.

## DNS

Point each host at its cluster's ingress, where the other FlyMind sites point (as of 2026-12-18):

- `joinus.flymind.ai` → A `209.38.185.13` (DigitalOcean)
- `joinus.flymind.ru` → A `135.106.152.221` (Selectel)

cert-manager issues each certificate once its name resolves.

## After a deploy

Read-only checks, on each cluster:

```bash
kubectl get pods -n joinus -l app=joinus-fe
```

```bash
kubectl get certificate -n joinus
```

```bash
curl -sI https://joinus.flymind.ai
```

The certificate is `letsencrypt-nginx-joinus-fe-ai` on DigitalOcean and
`letsencrypt-nginx-joinus-fe-prod-ru` on Selectel; `curl` answers 200 once DNS and TLS are in place
(same for `joinus.flymind.ru`).

## Rollback

```bash
kubectl rollout undo deployment/joinus-fe -n joinus
```

The next push to `main` deploys forward again.
