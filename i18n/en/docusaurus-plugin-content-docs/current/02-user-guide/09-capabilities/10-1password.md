---
title: Connect 1Password
description: Connect a dedicated 1Password vault to DesireCore with a read-only service account.
---

# Connect 1Password

Released v10.0.228 offers two different ways to use 1Password. Choose according to where you want credentials to remain:

| Method | When to use it | Where credentials are stored |
|---|---|---|
| Link 1Password items | Keep managing credentials in 1Password, with authorized access when needed | Locally stores item details and field mappings, not persistent copies of linked values; reads from the provider or reuses a short-lived in-memory cache |
| Import as built-in accounts | Copy selected items into DesireCore’s built-in vault | Creates independent encrypted copies on the device that no longer sync; no Service Account connection needed |

If you want to keep passwords managed only in 1Password, choose linking, not importing. The following steps first explain the read-only link.

Install [1Password CLI](https://www.1password.dev/cli/get-started) 2.18.0 or later on the device running the DesireCore service. You also need permission to create 1Password service accounts. Prepare a dedicated vault containing only the items you want to make available to DesireCore, not a vault containing unrelated personal passwords. The screenshots are historical examples of `DesireCore-Verify` in the Chinese interface; if the current web layout differs, follow the official creation wizard.

## Create a read-only service account in 1Password

1. Sign in to 1Password in your browser and open the [1Password service account wizard](https://start.1password.com/developer-tools/infrastructure-secrets/serviceaccount/?source=dev-portal). You can also use the current official navigation through the developer directory, choose Other in the infrastructure secrets management category, and create a service account. Enter a recognizable name and continue.

   ![Entering a name for the service account](/img/user-guide/1password/1password-service-account-name.jpg)

2. Under **Vault Access**, select only your dedicated vault. Leave the option to create new vaults off. Select the gear next to your vault and confirm that only **Read items** is checked. Leave write and share permissions off.

   ![The dedicated vault is selected with read access](/img/user-guide/1password/1password-service-account-vault.jpg)

   ![Only Read items is checked in the permissions menu](/img/user-guide/1password/1password-service-account-permissions.jpg)

3. Select **Next**. Under **Environment Access**, leave all environments unselected, then select **Create Account**. Permissions are fixed at creation. Create a new service account if you need a different scope.

   ![The Environment Access page shows that no environments are granted](/img/user-guide/1password/1password-service-account-environment.jpg)

4. Copy the service account token after creation. The page shows the token once. Treat it as you would a password; do not paste it into an agent conversation or a regular log. Use the dedicated connection form. [1Password service account guide](https://www.1password.dev/service-accounts/get-started)

## Connect in DesireCore and link items

1. Open **Resource Manager → Accounts** in DesireCore and select **1Password** among the credential sources. If the source is absent, check that the optional 1Password capability is enabled on the current instance; when disabled, linked access and desktop importing are unavailable.
2. In **Connect 1Password**, paste the service account token, enter the exact name of your dedicated vault, and select **Connect**. Connection checks the CLI, token and whether the vault is in the authorized list. Failed probes do not save a new connection. A successful connection stores the service account token encrypted for subsequent access. A healthy connection does not verify that the token is read-only or that agents can already read a particular item. You set the read-only scope when creating the service account in 1Password.
3. Once the source is healthy, browse the vault and select **Link** only for the items you need. Linking does not copy passwords; account details show available field names only. To change passwords, edit the item in 1Password.
4. In the account details, configure its item-level **Access grant** and check whether the intended agent can see that item.

### Choose an access grant

| Setting | Meaning |
|---|---|
| **Ask every time** (default) | Reads enter the approval flow; whether you personally need to confirm depends on the agent’s effective approval mode |
| **Auto-approve** | Passes the item’s read approval directly, without expanding agent visibility or other permissions |
| **Deny** | Prevents agents from reading this item |

Connection, linking and access are different steps. Each read first checks the item’s visibility, grant and whether the capability is still active, then applies approval and reads as needed, with an access record. The released version may reuse process memory cached for up to 60 seconds. This is not a synced copy, and does not mean every read sent a remote request. If grant records are temporarily unreadable, do not treat the UI error as permission to bypass approval.

If DesireCore reports that the vault is outside the authorized scope, check that its name matches 1Password exactly and confirm that the service account was created with access to that vault. Create a new service account if the remote permission scope must change, and connect with a new read-only token if the old one has expired or been revoked. If the item is renamed, its fields change, or it moves out of the vault, use **Refresh** on the 1Password source to update link information. A network or authentication failure does not mean that all remote items have been deleted.

### If you want a local built-in copy

On the device running the DesireCore service, enable the 1Password app’s **Settings → Developer → Integrate with 1Password CLI**, unlock the app and complete the authentication required by your device. Return to **Accounts → 1Password credential source** in DesireCore; in the **Import as built-in accounts** section, open **Import…**, select the items you permit copying, then select **Import selected**. This channel uses the desktop app’s authorized scope rather than the Service Account’s dedicated vault connection; review your selection carefully. A batch supports up to 50 items. Check the actual imported, skipped or unprocessed results.

Imported accounts are independent copies in the built-in vault. Changing a password or deleting an item in 1Password, or revoking the Service Account, does not update those copies automatically.

### Stop use and revoke access

- **Unlink** removes the local item link without deleting the remote item; its access grant remains.
- **Disconnect** clears local connection settings, linked items and the Service Account token. Linked access stops; reconnect and link again to restore access. This does not automatically revoke the service account in 1Password.
- **Disable or uninstall the 1Password capability** to block linked access and desktop importing. Clearing connection data also leaves imported built-in copies and item grants in place.

:::caution Disconnecting does not revoke all previously authorized data
After unlinking or disconnecting, linking the same item again may restore its previous grant, including approval-free access. To permanently stop access to a particular credential, consider setting the item’s grant to **Deny** before disconnecting or unlinking it. Check whether imported built-in accounts must also be denied or deleted separately. Finally, revoke the applicable service account in 1Password. This does not retract values already delivered to other tools or services or sign out sessions already established. If exposure is a concern, revoke sessions or rotate the credential at the actual account provider.
:::
