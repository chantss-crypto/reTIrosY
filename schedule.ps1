# Install once for the signed-in user. No credentials or elevated task privileges.
$ErrorActionPreference = 'Stop'
$name = 'reTIrosY weekly public data refresh'
$python = (Get-Command python.exe).Source
$collector = (Resolve-Path (Join-Path $PSScriptRoot 'collect.py')).Path
$action = New-ScheduledTaskAction -Execute $python -Argument ('-I "' + $collector + '"') -WorkingDirectory $PSScriptRoot
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday -At '09:00'
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 20) -MultipleInstances IgnoreNew -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
$principal = New-ScheduledTaskPrincipal -UserId ([Security.Principal.WindowsIdentity]::GetCurrent().Name) -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Principal $principal
Get-ScheduledTaskInfo -TaskName $name | Select-Object TaskName,NextRunTime
